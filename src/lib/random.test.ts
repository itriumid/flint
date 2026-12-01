import { describe, expect, it } from 'vitest';
import {
	clampChances,
	draw,
	drawNumbers,
	flicker,
	flipCoin,
	hasExtraChances,
	makeGroups,
	nameSize,
	order,
	randomBelow,
	readNames,
	rollDice,
	slowingDown,
	withChances,
	type Entry,
	type Source
} from './random';

/** A source that gives these words, in turn, then starts over. */
function words(...given: number[]): Source {
	let at = 0;
	return (array) => {
		for (let index = 0; index < array.length; index++) array[index] = given[at++ % given.length];
	};
}

const everyone = (...names: string[]): Entry[] => names.map((name) => ({ name, chances: 1 }));

describe('randomBelow', () => {
	it('draws again rather than favor the first few choices', () => {
		// 2^32 isn't a multiple of 3: its last word (2^32 - 1) would make 0 more likely, so it's thrown away.
		expect(randomBelow(3, words(2 ** 32 - 1, 5))).toBe(2);
		expect(randomBelow(3, words(7))).toBe(1);
	});

	it('gives every choice equally often over the whole of a word', () => {
		const counts = [0, 0, 0, 0];
		for (let word = 0; word < 4000; word++) counts[randomBelow(4, words(word))]++;
		expect(counts).toEqual([1000, 1000, 1000, 1000]);
	});

	it('refuses what it can not draw from', () => {
		expect(() => randomBelow(0)).toThrow(RangeError);
		expect(() => randomBelow(1.5)).toThrow(RangeError);
	});

	it('uses the browser when no source is given', () => {
		for (let draw = 0; draw < 100; draw++) expect(randomBelow(6)).toBeLessThan(6);
	});
});

describe('readNames', () => {
	it('reads one a line, or between commas or semicolons', () => {
		expect(readNames('Andi\nBudi, Citra; Dewi\n\n')).toEqual({
			names: ['Andi', 'Budi', 'Citra', 'Dewi'],
			repeated: 0
		});
	});

	it('takes off the numbers and bullets a list copied from a chat has', () => {
		expect(readNames('1. Andi\n2) Budi\n- Citra\n• Dewi\n* Eko').names).toEqual([
			'Andi',
			'Budi',
			'Citra',
			'Dewi',
			'Eko'
		]);
		// A number that's part of the name stays.
		expect(readNames('Room 12\n7 Eleven').names).toEqual(['Room 12', '7 Eleven']);
	});

	it('keeps one of a name typed twice, whatever its capitals, and says how many went', () => {
		expect(readNames('Andi\nandi\n  Budi  \nANDI')).toEqual({
			names: ['Andi', 'Budi'],
			repeated: 2
		});
	});

	it('closes up spaces inside a name', () => {
		expect(readNames('Siti   Nur\tAisyah').names).toEqual(['Siti Nur Aisyah']);
	});
});

describe('chances', () => {
	it('keeps the chances names already had when the list is edited', () => {
		const before = [{ name: 'Andi', chances: 3 }];
		expect(withChances(['andi', 'Budi'], before)).toEqual([
			{ name: 'andi', chances: 3 },
			{ name: 'Budi', chances: 1 }
		]);
	});

	it('keeps a number of chances between 1 and 99', () => {
		expect([0, -2, 2.6, 500, Number.NaN].map(clampChances)).toEqual([1, 1, 3, 99, 1]);
	});

	it('knows when anyone has more than one', () => {
		expect(hasExtraChances(everyone('Andi'))).toBe(false);
		expect(hasExtraChances([{ name: 'Andi', chances: 2 }])).toBe(true);
	});
});

describe('draw', () => {
	it('never draws a name twice', () => {
		const drawn = draw(everyone('Andi', 'Budi', 'Citra'), 3, words(0));
		expect(drawn).toEqual(['Andi', 'Budi', 'Citra']);
	});

	it('gives back fewer when fewer are left', () => {
		expect(draw(everyone('Andi', 'Budi'), 5)).toHaveLength(2);
		expect(draw([], 1)).toEqual([]);
	});

	it('makes a name with three chances three times as likely', () => {
		const entries = [
			{ name: 'Andi', chances: 3 },
			{ name: 'Budi', chances: 1 }
		];
		// Four tickets: 0, 1 and 2 are Andi's, 3 is Budi's.
		const counts: Record<string, number> = { Andi: 0, Budi: 0 };
		for (let word = 0; word < 4000; word++) counts[draw(entries, 1, words(word))[0]]++;
		expect(counts).toEqual({ Andi: 3000, Budi: 1000 });
	});

	it('puts everyone in an order, each once', () => {
		const names = ['Andi', 'Budi', 'Citra', 'Dewi', 'Eko'];
		expect([...order(everyone(...names))].sort()).toEqual(names);
	});
});

describe('makeGroups', () => {
	const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
	const sizes = (groups: string[][]) => groups.map((group) => group.length);

	it('deals everyone out, no two groups more than one apart', () => {
		const groups = makeGroups(names, 'groups', 3);
		expect(sizes(groups)).toEqual([3, 2, 2]);
		expect(groups.flat().sort()).toEqual(names);
	});

	it('makes groups of a size, the last ones a person short when it does not divide', () => {
		expect(sizes(makeGroups(names, 'size', 2))).toEqual([2, 2, 2, 1]);
		expect(sizes(makeGroups(names, 'size', 3))).toEqual([3, 2, 2]);
	});

	it('never makes an empty group', () => {
		expect(sizes(makeGroups(['A', 'B'], 'groups', 5))).toEqual([1, 1]);
		expect(makeGroups([], 'groups', 2)).toEqual([]);
	});
});

describe('drawNumbers', () => {
	it('draws from the range, both ends included', () => {
		const drawn = drawNumbers(1, 3, 3, false);
		expect('numbers' in drawn && [...drawn.numbers].sort()).toEqual([1, 2, 3]);
		expect(drawNumbers(5, 5, 1, false)).toEqual({ numbers: [5] });
	});

	it('takes the ends either way round', () => {
		expect(drawNumbers(10, 1, 1, true, words(0))).toEqual({ numbers: [1] });
	});

	it('says what stops it', () => {
		expect(drawNumbers(1, 3, 4, false)).toEqual({ problem: 'not-enough' });
		expect(drawNumbers(1, 3, 4, true)).toHaveProperty('numbers');
		expect(drawNumbers(1.5, 3, 1, true)).toEqual({ problem: 'not-whole' });
		expect(drawNumbers(1, 2_000_000_000, 1, true)).toEqual({ problem: 'too-large' });
		expect(drawNumbers(1, 10, 0, true)).toEqual({ problem: 'too-many' });
		expect(drawNumbers(1, 10, 1001, true)).toEqual({ problem: 'too-many' });
	});

	it('draws negative numbers', () => {
		expect(drawNumbers(-3, -1, 1, true, words(0))).toEqual({ numbers: [-3] });
	});
});

describe('dice and a coin', () => {
	it('rolls each die from 1 to its sides, and adds them up', () => {
		expect(rollDice(3, 6, words(0, 5, 2))).toEqual({ rolls: [1, 6, 3], total: 10 });
		expect(rollDice(50, 20).rolls).toHaveLength(10);
	});

	it('flips heads or tails', () => {
		expect(flipCoin(words(0))).toBe('heads');
		expect(flipCoin(words(1))).toBe('tails');
	});
});

describe('the reveal', () => {
	it('flickers through the names, never one twice in a row, and lands on the one drawn', () => {
		const names = ['Andi', 'Budi', 'Citra'];
		const shown = flicker(names, 'Citra', 20);
		expect(shown).toHaveLength(20);
		expect(shown.at(-1)).toBe('Citra');
		expect(shown.at(-2)).not.toBe('Citra');
		for (let at = 1; at < shown.length; at++) expect(shown[at]).not.toBe(shown[at - 1]);
	});

	it('never repeats a name before landing with only two names', () => {
		for (const landing of ['Andi', 'Budi'])
			for (let run = 0; run < 200; run++) {
				const shown = flicker(['Andi', 'Budi'], landing, 18);
				expect(shown.at(-1)).toBe(landing);
				for (let at = 1; at < shown.length; at++) expect(shown[at]).not.toBe(shown[at - 1]);
			}
	});

	it('has nothing to flicker with one name', () => {
		expect(flicker(['Andi'], 'Andi', 20)).toEqual(['Andi']);
	});

	it('slows down towards the landing, and takes about as long as asked', () => {
		const waits = slowingDown(20, 1600);
		expect(waits).toHaveLength(19);
		for (let at = 1; at < waits.length; at++)
			expect(waits[at]).toBeGreaterThanOrEqual(waits[at - 1]);
		const total = waits.reduce((sum, wait) => sum + wait, 0);
		expect(Math.abs(total - 1600)).toBeLessThan(40);
	});

	it('sets a long name smaller, by its longest word', () => {
		expect(nameSize('Rina')).toBe(1);
		expect(nameSize('Fajar')).toBe(1);
		expect(nameSize('Christopher')).toBe(4);
		expect(nameSize('Siti Nur Aisyah')).toBe(3);
		expect(nameSize('Muhammad Abdurrahman Wahid')).toBe(4);
		expect(nameSize('Pneumonoultramicroscopic')).toBe(5);
	});
});
