// What Pick at random decides: reading a pasted list of names, and every draw. The page only shows
// what these return. Every draw takes its randomness from the browser's own source for keys and
// passwords (crypto.getRandomValues), and turns it into a choice without favoring anyone: a number
// that would make the last few choices more likely is thrown away and drawn again (rejection
// sampling), so 7 names each get exactly a seventh, not 7 into 2^32's remainder.

/** Where the randomness comes from: the browser's, or a fixed one in the tests. */
export type Source = (words: Uint32Array<ArrayBuffer>) => void;

const browser: Source = (words) => void crypto.getRandomValues(words);

const WORD = 2 ** 32;

/** A whole number from 0 up to, not including, `below` (at most 2^32), each equally likely. */
export function randomBelow(below: number, source: Source = browser): number {
	if (!Number.isInteger(below) || below < 1 || below > WORD)
		throw new RangeError(`Can't draw below ${below}`);
	// The largest multiple of `below` that fits in a word: anything at or over it is drawn again.
	const limit = WORD - (WORD % below);
	const word = new Uint32Array(1);
	for (;;) {
		source(word);
		if (word[0] < limit) return word[0] % below;
	}
}

/** A name on the list, and how many chances it has: 1 unless someone gave it more. */
export interface Entry {
	name: string;
	chances: number;
}

/** The most chances one name can have. */
export const MOST_CHANCES = 99;
/** The most names a list can hold. */
export const MOST_NAMES = 1000;
/** The longest a name can be, in characters. */
export const LONGEST_NAME = 80;

/**
 * The names in what was typed or pasted: one a line, or between commas or semicolons. A list copied
 * from a chat often comes numbered or bulleted ("1. Andi", "- Budi"), so that's taken off. The
 * same name twice (whatever its capitals) is one name: `repeated` says how many were dropped.
 */
export function readNames(typed: string): { names: string[]; repeated: number } {
	const names: string[] = [];
	const seen = new Set<string>();
	let repeated = 0;
	for (const piece of typed.split(/[\n,;]/)) {
		const name = piece
			.replace(/^\s*(?:\d{1,3}[.)]|[-*•·])\s+/u, '')
			.replace(/\s+/g, ' ')
			.trim()
			.slice(0, LONGEST_NAME);
		if (!name) continue;
		const key = nameKey(name);
		if (seen.has(key)) {
			repeated++;
			continue;
		}
		if (names.length === MOST_NAMES) break;
		seen.add(key);
		names.push(name);
	}
	return { names, repeated };
}

/** A name as it's compared with others: its spaces closed up, whatever its capitals. */
export const nameKey = (name: string) => name.replace(/\s+/g, ' ').trim().toLocaleLowerCase();

/** The names as entries, keeping the chances any of them already had. */
export function withChances(names: string[], before: Entry[] = []): Entry[] {
	// The first of a name typed twice is the one kept, so its chances are the ones that count.
	const had = new Map<string, number>();
	for (const entry of before) {
		const key = nameKey(entry.name);
		if (!had.has(key)) had.set(key, entry.chances);
	}
	return names.map((name) => ({ name, chances: had.get(nameKey(name)) ?? 1 }));
}

/** A number of chances as typed, kept between 1 and the most. */
export const clampChances = (chances: number) =>
	Number.isFinite(chances) ? Math.min(MOST_CHANCES, Math.max(1, Math.round(chances))) : 1;

/** Whether anyone has more than one chance. */
export const hasExtraChances = (entries: Entry[]) => entries.some((entry) => entry.chances > 1);

/**
 * `count` names drawn one after another, none twice: each draw is among those still left, a name
 * with three chances three times as likely as one with one. Fewer come back if fewer are left.
 */
export function draw(entries: Entry[], count: number, source: Source = browser): string[] {
	const left = entries.filter((entry) => entry.chances > 0);
	const drawn: string[] = [];
	while (drawn.length < count && left.length > 0) {
		const total = left.reduce((sum, entry) => sum + entry.chances, 0);
		let ticket = randomBelow(total, source);
		const at = left.findIndex((entry) => (ticket -= entry.chances) < 0);
		drawn.push(left[at].name);
		left.splice(at, 1);
	}
	return drawn;
}

/** Everyone, in an order drawn at random (chances count here too: more, sooner). */
export const order = (entries: Entry[], source: Source = browser) =>
	draw(entries, entries.length, source);

/** How groups are made: a number of groups, or a number of people in each. */
export type GroupBy = 'groups' | 'size';

/**
 * Everyone shuffled, then dealt into groups one at a time, like cards, so no two groups differ by
 * more than one person. Chances don't count here: everyone's in a group exactly once.
 */
export function makeGroups(
	names: string[],
	by: GroupBy,
	count: number,
	source: Source = browser
): string[][] {
	if (names.length === 0) return [];
	const size = Math.max(1, Math.floor(count));
	const groups = Math.min(
		names.length,
		by === 'groups' ? size : Math.max(1, Math.ceil(names.length / size))
	);
	const shuffled = order(
		names.map((name) => ({ name, chances: 1 })),
		source
	);
	const dealt: string[][] = Array.from({ length: groups }, () => []);
	shuffled.forEach((name, index) => dealt[index % groups].push(name));
	return dealt;
}

/** The widest range of numbers that can be drawn from, either side of zero. */
export const LARGEST_NUMBER = 1_000_000_000;
/** The most numbers one draw makes. */
export const MOST_NUMBERS = 1000;

export type NumbersProblem = 'not-whole' | 'too-large' | 'too-many' | 'not-enough';

/**
 * `count` whole numbers from `from` to `to`, both included, in the order drawn. Without repeats,
 * no number comes twice, so there can't be more of them than the range holds.
 */
export function drawNumbers(
	from: number,
	to: number,
	count: number,
	repeats: boolean,
	source: Source = browser
): { numbers: number[] } | { problem: NumbersProblem } {
	if (![from, to, count].every(Number.isInteger)) return { problem: 'not-whole' };
	if (Math.abs(from) > LARGEST_NUMBER || Math.abs(to) > LARGEST_NUMBER)
		return { problem: 'too-large' };
	if (count < 1 || count > MOST_NUMBERS) return { problem: 'too-many' };
	const low = Math.min(from, to);
	const span = Math.max(from, to) - low + 1;
	if (!repeats && count > span) return { problem: 'not-enough' };
	const numbers: number[] = [];
	const seen = new Set<number>();
	while (numbers.length < count) {
		const number = low + randomBelow(span, source);
		if (!repeats && seen.has(number)) continue;
		seen.add(number);
		numbers.push(number);
	}
	return { numbers };
}

/** The dice that can be rolled, by their number of sides. */
export const DICE_SIDES = [4, 6, 8, 10, 12, 20] as const;
export type Sides = (typeof DICE_SIDES)[number];
/** The most dice rolled at once. */
export const MOST_DICE = 10;

/** `count` dice with `sides` sides, and their total. */
export function rollDice(count: number, sides: Sides, source: Source = browser) {
	const dice = Math.min(MOST_DICE, Math.max(1, Math.floor(count)));
	const rolls = Array.from({ length: dice }, () => 1 + randomBelow(sides, source));
	return { rolls, total: rolls.reduce((sum, roll) => sum + roll, 0) };
}

export type Side = 'heads' | 'tails';

export const flipCoin = (source: Source = browser): Side =>
	randomBelow(2, source) === 0 ? 'heads' : 'tails';

/**
 * The names that flicker past before the one drawn lands: drawn from the list, never the same one
 * twice in a row, and ending on the one drawn. With one name there's nothing to flicker.
 */
export function flicker(
	names: string[],
	landing: string,
	frames: number,
	source: Source = browser
): string[] {
	if (names.length < 2) return [landing];
	const shown: string[] = [];
	for (let frame = 0; frame < frames - 1; frame++) {
		const last = shown.at(-1);
		// The last before landing isn't the one landing either, so the landing is a change.
		const avoid = new Set([last, frame === frames - 2 ? landing : undefined]);
		const choices = names.filter((name) => !avoid.has(name));
		shown.push(choices.length ? choices[randomBelow(choices.length, source)] : names[0]);
	}
	return [...shown, landing];
}

/**
 * How long each flickered name stays, in milliseconds: quick at first, then slowing towards the
 * landing, the way something spun comes to rest. They add up to about `total`.
 */
export function slowingDown(frames: number, total = 1600): number[] {
	if (frames < 2) return [0];
	// Each wait grows by the same ratio, from 40 ms, so the last few are long enough to read.
	const first = 40;
	let ratio = 1.2;
	// Find the ratio that makes the waits add up to the total (a geometric series), by halving.
	let low = 1;
	let high = 2;
	for (let step = 0; step < 40; step++) {
		ratio = (low + high) / 2;
		const sum = (first * (ratio ** (frames - 1) - 1)) / (ratio - 1);
		if (sum > total) high = ratio;
		else low = ratio;
	}
	return Array.from({ length: frames - 1 }, (_, index) => Math.round(first * ratio ** index));
}

/**
 * How large a drawn name is set, from 1 (largest) to 5, so a long one still fits a phone's width.
 * By its longest word, since longer names wrap between their words.
 */
export function nameSize(name: string): 1 | 2 | 3 | 4 | 5 {
	const longest = Math.max(...name.split(/\s+/).map((word) => [...word].length));
	const length = Math.max(longest, [...name].length / 2);
	if (length <= 5) return 1;
	if (length <= 7) return 2;
	if (length <= 10) return 3;
	if (length <= 14) return 4;
	return 5;
}
