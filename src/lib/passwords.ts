// What Make a password decides: passwords, passphrases, PINs and UUIDs, and how strong each is.
// Every character and word is drawn with randomBelow (random.ts): the browser's own random numbers,
// the kind used for keys, with nothing favored. Nothing here keeps or sends what it makes.

import { randomBelow, type Source } from './random';

export const LOWER = 'abcdefghijklmnopqrstuvwxyz';
export const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const DIGITS = '0123456789';
/** Symbols that forms accept and that type the same on any keyboard: no quotes, slashes or spaces. */
export const SYMBOLS = '!#$%&*+-=?@^_';
/** Characters easily mistaken for one another when read or typed from another screen. */
export const LOOK_ALIKES = '0Oo1lI';

export const SHORTEST = 8;
export const LONGEST = 64;

export interface PasswordOptions {
	length: number;
	upper: boolean;
	digits: boolean;
	symbols: boolean;
	/** Leave out characters that look alike (0 and O, 1, l and I). */
	plain: boolean;
}

export const DEFAULT_PASSWORD: PasswordOptions = {
	length: 20,
	upper: true,
	digits: true,
	symbols: true,
	plain: true
};

const without = (set: string, leave: string) =>
	[...set].filter((character) => !leave.includes(character)).join('');

/** The sets a password draws from: lowercase always, then each one asked for. */
export function characterSets(options: PasswordOptions): string[] {
	const sets = [LOWER];
	if (options.upper) sets.push(UPPER);
	if (options.digits) sets.push(DIGITS);
	if (options.symbols) sets.push(SYMBOLS);
	return options.plain ? sets.map((set) => without(set, LOOK_ALIKES)) : sets;
}

const clampLength = (length: number) =>
	Math.min(LONGEST, Math.max(SHORTEST, Math.round(Number.isFinite(length) ? length : 20)));

/**
 * A password with at least one character from every set asked for, since many sites require
 * that. It's drawn whole and drawn again when a set is missing, which keeps every password that
 * qualifies exactly as likely as any other.
 */
export function makePassword(options: PasswordOptions, source?: Source): string {
	const sets = characterSets(options);
	const all = sets.join('');
	const length = clampLength(options.length);
	for (;;) {
		const password = Array.from({ length }, () => all[randomBelow(all.length, source)]).join('');
		if (sets.every((set) => [...password].some((character) => set.includes(character))))
			return password;
	}
}

/**
 * How many bits of strength a password has: the log of how many passwords it could have been.
 * Only those holding every set asked for are kept, so the ones missing a set are taken off (by
 * inclusion and exclusion, as a share of all of them, so the numbers stay small).
 */
export function passwordBits(options: PasswordOptions): number {
	const sets = characterSets(options);
	const all = sets.join('').length;
	const length = clampLength(options.length);
	let share = 0;
	for (let missing = 0; missing < 1 << sets.length; missing++) {
		const left = sets.reduce(
			(size, set, index) => (missing & (1 << index) ? size - set.length : size),
			all
		);
		const sign = (-1) ** [...missing.toString(2)].filter((bit) => bit === '1').length;
		share += sign * (left / all) ** length;
	}
	return length * Math.log2(all) + Math.log2(share);
}

/** What a character is, for telling them apart on screen. */
export function characterKind(character: string): 'letter' | 'digit' | 'symbol' {
	if (DIGITS.includes(character)) return 'digit';
	if (LOWER.includes(character.toLowerCase())) return 'letter';
	return 'symbol';
}

export const FEWEST_DIGITS = 4;
export const MOST_DIGITS = 12;

/** A PIN of `length` digits, each from 0 to 9. */
export function makePin(length: number, source?: Source): string {
	const digits = Math.min(MOST_DIGITS, Math.max(FEWEST_DIGITS, Math.round(length)));
	return Array.from({ length: digits }, () => DIGITS[randomBelow(10, source)]).join('');
}

export const pinBits = (length: number) => length * Math.log2(10);

export type Separator = '-' | '.' | ' ';
export const SEPARATORS: Separator[] = ['-', '.', ' '];
export const FEWEST_WORDS = 4;
export const MOST_WORDS = 10;

export interface PassphraseOptions {
	words: number;
	separator: Separator;
	/** Each word starts with a capital, for sites that require one. */
	capitals: boolean;
	/** A digit after one of the words, for sites that require one. */
	number: boolean;
}

export const DEFAULT_PASSPHRASE: PassphraseOptions = {
	words: 6,
	separator: '-',
	capitals: false,
	number: false
};

/** A word list read from its module: one word a line. */
export const wordsIn = (list: string) => list.split('\n');

/** Words drawn from the list, any of them as likely as any other, the same word allowed twice. */
export function makePassphrase(
	list: string[],
	options: PassphraseOptions,
	source?: Source
): string {
	const count = Math.min(MOST_WORDS, Math.max(FEWEST_WORDS, Math.round(options.words)));
	const words = Array.from({ length: count }, () => list[randomBelow(list.length, source)]).map(
		(word) => (options.capitals ? word[0].toUpperCase() + word.slice(1) : word)
	);
	if (options.number) {
		const at = randomBelow(count, source);
		words[at] += DIGITS[randomBelow(10, source)];
	}
	return words.join(options.separator);
}

export function passphraseBits(listLength: number, options: PassphraseOptions): number {
	const count = Math.min(MOST_WORDS, Math.max(FEWEST_WORDS, Math.round(options.words)));
	const words = count * Math.log2(listLength);
	// Where the digit goes, and which digit it is.
	return options.number ? words + Math.log2(count * 10) : words;
}

/** A version 4 UUID: 122 random bits, in the usual groups. */
export function makeUuid(source?: Source): string {
	const hex = Array.from({ length: 32 }, () => randomBelow(16, source).toString(16));
	hex[12] = '4';
	hex[16] = ((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16);
	const text = hex.join('');
	return [
		text.slice(0, 8),
		text.slice(8, 12),
		text.slice(12, 16),
		text.slice(16, 20),
		text.slice(20)
	].join('-');
}

export const UUID_BITS = 122;

export type Strength = 'weak' | 'fair' | 'good' | 'strong' | 'veryStrong';

/**
 * How strong, in words, by bits: under 40 falls to a determined guesser quickly; 60 or more is
 * good for an account; 80 or more holds even if a site's stored passwords are stolen.
 */
export function strength(bits: number): Strength {
	if (bits < 40) return 'weak';
	if (bits < 60) return 'fair';
	if (bits < 80) return 'good';
	if (bits < 110) return 'strong';
	return 'veryStrong';
}
