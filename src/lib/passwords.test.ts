import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import english from './words/english';
import indonesian from './words/indonesian';
import {
	characterKind,
	characterSets,
	DEFAULT_PASSPHRASE,
	DEFAULT_PASSWORD,
	DIGITS,
	LOOK_ALIKES,
	makePassphrase,
	makePassword,
	makePin,
	makeUuid,
	passphraseBits,
	passwordBits,
	pinBits,
	strength,
	SYMBOLS,
	UPPER,
	wordsIn
} from './passwords';
import type { Source } from './random';

/** A source that gives these words, in turn, then starts over. */
function words(...given: number[]): Source {
	let at = 0;
	return (array) => {
		for (let index = 0; index < array.length; index++) array[index] = given[at++ % given.length];
	};
}

describe('passwords', () => {
	it('are as long as asked, between 8 and 64', () => {
		expect(makePassword({ ...DEFAULT_PASSWORD, length: 20 })).toHaveLength(20);
		expect(makePassword({ ...DEFAULT_PASSWORD, length: 3 })).toHaveLength(8);
		expect(makePassword({ ...DEFAULT_PASSWORD, length: 500 })).toHaveLength(64);
	});

	it('hold at least one of every kind of character asked for', () => {
		for (let run = 0; run < 200; run++) {
			const password = makePassword({ ...DEFAULT_PASSWORD, length: 8 });
			expect(password).toMatch(/[a-z]/);
			expect([...password].some((c) => UPPER.includes(c))).toBe(true);
			expect([...password].some((c) => DIGITS.includes(c))).toBe(true);
			expect([...password].some((c) => SYMBOLS.includes(c))).toBe(true);
		}
	});

	it('use only what was asked for', () => {
		const options = { ...DEFAULT_PASSWORD, upper: false, digits: false, symbols: false };
		expect(makePassword(options)).toMatch(/^[a-z]+$/);
	});

	it('leave out look-alikes when asked', () => {
		for (let run = 0; run < 100; run++)
			expect([...makePassword(DEFAULT_PASSWORD)].some((c) => LOOK_ALIKES.includes(c))).toBe(false);
		expect(characterSets({ ...DEFAULT_PASSWORD, plain: false }).join('')).toContain('0');
	});

	it('draw again rather than skip a kind, so no password is favored', () => {
		// Lowercase only, then a draw holding every kind: 'a' (0) is lowercase, so the all-lowercase
		// first draw is thrown away.
		const options = { ...DEFAULT_PASSWORD, length: 8, symbols: false, digits: false };
		const all = characterSets(options).join('');
		const upper = all.indexOf('B');
		expect(makePassword(options, words(0, 0, 0, 0, 0, 0, 0, 0, upper, 0, 0, 0, 0, 0, 0, 0))).toBe(
			'Baaaaaaa'
		);
	});

	it('count their strength in bits', () => {
		// 20 characters from 24 + 24 + 8 + 13 = 69 (look-alikes left out): about 122 bits.
		expect(Math.round(passwordBits(DEFAULT_PASSWORD))).toBe(122);
	});

	it('count only the passwords that hold every kind asked for', () => {
		// 12 from 24 lowercase and 8 digits is 60 bits, less those with no digit or no letter.
		const options = { ...DEFAULT_PASSWORD, length: 12, upper: false, symbols: false };
		const qualifying = 32 ** 12 - 24 ** 12 - 8 ** 12;
		expect(passwordBits(options)).toBeCloseTo(Math.log2(qualifying), 9);
		expect(strength(passwordBits(options))).toBe('fair');
		// One set: nothing taken off.
		expect(passwordBits({ ...options, digits: false })).toBeCloseTo(12 * Math.log2(24), 9);
	});

	it('tell letters, digits and symbols apart', () => {
		expect(['k', 'R', '7', '#'].map(characterKind)).toEqual([
			'letter',
			'letter',
			'digit',
			'symbol'
		]);
	});
});

describe('PINs', () => {
	it('are digits only, 4 to 12 of them', () => {
		expect(makePin(6)).toMatch(/^\d{6}$/);
		expect(makePin(1)).toHaveLength(4);
		expect(makePin(40)).toHaveLength(12);
		expect(Math.round(pinBits(6))).toBe(20);
	});
});

describe('passphrases', () => {
	const list = ['orbit', 'candle', 'meadow', 'tusk'];

	it('join words with the separator chosen', () => {
		expect(makePassphrase(list, DEFAULT_PASSPHRASE, words(0, 1, 2, 3, 0, 1))).toBe(
			'orbit-candle-meadow-tusk-orbit-candle'
		);
		expect(
			makePassphrase(list, { ...DEFAULT_PASSPHRASE, words: 4, separator: ' ' }, words(3))
		).toBe('tusk tusk tusk tusk');
	});

	it('start each word with a capital, and add a digit, when asked', () => {
		const options = { ...DEFAULT_PASSPHRASE, words: 4, capitals: true, number: true };
		// Four words, then where the digit goes (the second word), then the digit (7).
		expect(makePassphrase(list, options, words(0, 1, 2, 3, 1, 7))).toBe(
			'Orbit-Candle7-Meadow-Tusk'
		);
	});

	it('count about 12.9 bits a word from 7,776', () => {
		expect(Math.round(passphraseBits(7776, DEFAULT_PASSPHRASE))).toBe(78);
		expect(Math.round(passphraseBits(7776, { ...DEFAULT_PASSPHRASE, number: true }))).toBe(83);
	});
});

describe('the word lists', () => {
	it.each([
		['English', english, 'abae49761b88f3f1ba31ef944bea1f61b795a3cd7e1cfb7d276ed45bf77967ba'],
		['Indonesian', indonesian, '9c00356e2e3a8426b7da6f6b9c14af621651f5bcf36a06f83f774266a9221139']
	])('%s has 7,776 different words, unchanged since it was checked', (_, list, sha) => {
		const read = wordsIn(list);
		expect(read).toHaveLength(7776);
		expect(new Set(read).size).toBe(7776);
		expect(read.every((word) => /^[a-z-]+$/.test(word))).toBe(true);
		expect(createHash('sha256').update(list).digest('hex')).toBe(sha);
	});
});

describe('UUIDs', () => {
	it('are version 4, in the usual groups', () => {
		expect(makeUuid()).toMatch(
			/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
		);
	});
});

describe('strength', () => {
	it('says how strong, in steps', () => {
		expect([20, 45, 65, 90, 121].map(strength)).toEqual([
			'weak',
			'fair',
			'good',
			'strong',
			'veryStrong'
		]);
	});
});
