// Pick at random's lists, kept on this device so an arisan or a team can be drawn from again next
// week: each list's name, its names and their chances, and who's been picked from it, round by
// round. They're in this browser's local storage and nowhere else, never sent, and the page says
// so beside them, with a way to forget one list or all of them. Storage can be missing or full (a
// private window, blocked site data): the tool still works, it just remembers nothing.
//
// A list can also travel in a link, after the #, which never reaches a server: its name, names and
// chances, compressed, and nothing about who's been picked. A link carries a list, not a draw.

import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import {
	clampChances,
	LONGEST_NAME,
	MOST_NAMES,
	nameKey,
	readNames,
	withChances,
	type Entry
} from './random';

/** In local storage. */
export const LISTS_KEY = 'flint-pick-lists';

/**
 * The shape of what's kept. Anything of another version is ignored, so a later change to the
 * shape can't break a page that finds an old one: bump this when the shape changes.
 */
export const LISTS_VERSION = 1;

/** The most lists kept, and the most rounds kept for each. */
export const MOST_LISTS = 50;
export const MOST_ROUNDS = 1000;

export interface PickList {
	id: string;
	name: string;
	entries: Entry[];
	/** Who's been picked, a round at a time, oldest first. */
	rounds: string[][];
	/** Whether those picked are left out of the next draw. */
	leaveOut: boolean;
}

export interface Kept {
	lists: PickList[];
	/** The list in use. */
	current: string;
}

/** A new list's id: random, so two made on different days never meet. */
export const newId = () => crypto.randomUUID();

export const emptyList = (id: string = newId()): PickList => ({
	id,
	name: '',
	entries: [],
	rounds: [],
	leaveOut: true
});

const isString = (value: unknown): value is string => typeof value === 'string';

/** A list as kept, checked: names read as if typed, chances kept in bounds. */
function readList(value: unknown): PickList | undefined {
	if (typeof value !== 'object' || value === null) return undefined;
	const { id, name, entries, rounds, leaveOut } = value as Record<string, unknown>;
	if (!isString(id) || !id || !isString(name) || !Array.isArray(entries)) return undefined;
	const chances = entries.filter(
		(entry): entry is Entry =>
			typeof entry === 'object' &&
			entry !== null &&
			isString((entry as Entry).name) &&
			typeof (entry as Entry).chances === 'number'
	);
	const { names } = readNames(chances.map((entry) => entry.name).join('\n'));
	return {
		id,
		name: name.slice(0, LONGEST_NAME),
		entries: withChances(
			names,
			chances.map((entry) => ({ ...entry, chances: clampChances(entry.chances) }))
		),
		rounds: Array.isArray(rounds)
			? rounds
					.filter((round): round is unknown[] => Array.isArray(round))
					.map((round) => round.filter(isString))
					.filter((round) => round.length > 0)
					.slice(-MOST_ROUNDS)
			: [],
		leaveOut: leaveOut !== false
	};
}

/** What was kept, or nothing if it can't be read. */
export function readKept(stored: string | null): Kept | undefined {
	try {
		const kept: unknown = JSON.parse(stored ?? 'null');
		if (typeof kept !== 'object' || kept === null) return undefined;
		const { version, lists, current } = kept as Record<string, unknown>;
		if (version !== LISTS_VERSION || !Array.isArray(lists)) return undefined;
		const read = lists
			.map(readList)
			.filter((list): list is PickList => Boolean(list))
			.slice(0, MOST_LISTS);
		if (read.length === 0) return undefined;
		const at = read.find((list) => list.id === current) ?? read[0];
		return { lists: read, current: at.id };
	} catch {
		return undefined;
	}
}

/** Whether a list holds anything worth keeping. */
export const isBlank = (list: PickList) =>
	list.entries.length === 0 && list.rounds.length === 0 && !list.name;

/** What's kept, as stored: lists with nothing in them aren't. */
export function writeKept(kept: Kept): string | undefined {
	const lists = kept.lists.filter((list) => !isBlank(list)).slice(0, MOST_LISTS);
	if (lists.length === 0) return undefined;
	return JSON.stringify({ version: LISTS_VERSION, current: kept.current, lists });
}

export function loadKept(): Kept | undefined {
	try {
		return readKept(localStorage.getItem(LISTS_KEY));
	} catch {
		return undefined;
	}
}

export function saveKept(kept: Kept) {
	try {
		const stored = writeKept(kept);
		if (stored) localStorage.setItem(LISTS_KEY, stored);
		else localStorage.removeItem(LISTS_KEY);
	} catch {
		// Nowhere to keep it: see above.
	}
}

export function forgetAll() {
	try {
		localStorage.removeItem(LISTS_KEY);
	} catch {
		// Nothing was kept, then.
	}
}

/** Everyone picked from a list so far, by their names in lower case. */
export const pickedSoFar = (list: PickList) => new Set(list.rounds.flat().map(nameKey));

/** Those on the list who haven't been picked yet. */
export function stillIn(list: PickList): Entry[] {
	const picked = pickedSoFar(list);
	return list.entries.filter((entry) => !picked.has(nameKey(entry.name)));
}

/** The list after a round, keeping no more rounds than the most. */
export const withRound = (list: PickList, round: string[]): PickList => ({
	...list,
	rounds: [...list.rounds, round].slice(-MOST_ROUNDS)
});

/** The list without its last round: an undo, putting those picked back in. */
export const withoutLastRound = (list: PickList): PickList => ({
	...list,
	rounds: list.rounds.slice(0, -1)
});

const SHARED = 'list=';

/** A list as a link's fragment: its name, names and any extra chances. */
export function listFragment(list: Pick<PickList, 'name' | 'entries'>): string {
	const entries = list.entries.map((entry) =>
		entry.chances > 1 ? [entry.name, entry.chances] : entry.name
	);
	return SHARED + compressToEncodedURIComponent(JSON.stringify({ n: list.name, e: entries }));
}

/** The list in a link's fragment, checked like one typed in, or nothing. */
export function listFromFragment(hash: string): Pick<PickList, 'name' | 'entries'> | undefined {
	const fragment = hash.replace(/^#/, '');
	if (!fragment.startsWith(SHARED)) return undefined;
	try {
		const read: unknown = JSON.parse(
			decompressFromEncodedURIComponent(fragment.slice(SHARED.length)) ?? 'null'
		);
		if (typeof read !== 'object' || read === null) return undefined;
		const { n, e } = read as Record<string, unknown>;
		if (!Array.isArray(e)) return undefined;
		const given: Entry[] = e.slice(0, MOST_NAMES * 2).flatMap((entry): Entry[] => {
			if (isString(entry)) return [{ name: entry, chances: 1 }];
			if (Array.isArray(entry) && isString(entry[0]) && typeof entry[1] === 'number')
				return [{ name: entry[0], chances: clampChances(entry[1]) }];
			return [];
		});
		const { names } = readNames(given.map((entry) => entry.name).join('\n'));
		if (names.length === 0) return undefined;
		return {
			name: isString(n) ? n.slice(0, LONGEST_NAME) : '',
			entries: withChances(names, given)
		};
	} catch {
		return undefined;
	}
}
