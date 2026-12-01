import { describe, expect, it } from 'vitest';
import {
	emptyList,
	listFragment,
	listFromFragment,
	LISTS_VERSION,
	MOST_ROUNDS,
	pickedSoFar,
	readKept,
	stillIn,
	withoutLastRound,
	withRound,
	writeKept,
	type PickList
} from './lists';

const arisan: PickList = {
	id: 'a',
	name: 'Arisan RT 05',
	entries: [
		{ name: 'Andi', chances: 1 },
		{ name: 'Budi', chances: 2 },
		{ name: 'Citra', chances: 1 }
	],
	rounds: [['Budi']],
	leaveOut: true
};

describe('keeping lists', () => {
	it('reads back what it wrote', () => {
		const stored = writeKept({ lists: [arisan], current: 'a' });
		expect(readKept(stored ?? null)).toEqual({ lists: [arisan], current: 'a' });
	});

	it('keeps nothing for lists with nothing in them', () => {
		expect(writeKept({ lists: [emptyList('b')], current: 'b' })).toBeUndefined();
	});

	it('reads nothing from what it can not read, or another version', () => {
		expect(readKept(null)).toBeUndefined();
		expect(readKept('{not json')).toBeUndefined();
		expect(
			readKept(JSON.stringify({ version: LISTS_VERSION + 1, lists: [arisan] }))
		).toBeUndefined();
	});

	it('checks what it reads, as if typed in', () => {
		const stored = JSON.stringify({
			version: LISTS_VERSION,
			current: 'gone',
			lists: [
				{
					...arisan,
					entries: [
						{ name: ' Andi ', chances: 400 },
						{ name: 'andi', chances: 1 },
						{ name: 5, chances: 1 }
					],
					rounds: [['Andi', 3], [], 'Budi']
				},
				{ id: 7 }
			]
		});
		expect(readKept(stored)).toEqual({
			current: 'a',
			lists: [{ ...arisan, entries: [{ name: 'Andi', chances: 99 }], rounds: [['Andi']] }]
		});
	});
});

describe('rounds', () => {
	it('leaves out who has been picked, whatever their capitals', () => {
		const list = withRound(arisan, ['citra']);
		expect(pickedSoFar(list)).toEqual(new Set(['budi', 'citra']));
		expect(stillIn(list).map((entry) => entry.name)).toEqual(['Andi']);
	});

	it('undoes the last round', () => {
		expect(withoutLastRound(withRound(arisan, ['Andi']))).toEqual(arisan);
	});

	it('keeps no more rounds than the most', () => {
		let list = arisan;
		for (let round = 0; round < MOST_ROUNDS + 5; round++) list = withRound(list, ['Andi']);
		expect(list.rounds).toHaveLength(MOST_ROUNDS);
	});
});

describe('a list in a link', () => {
	it('carries its name, names and chances, and not who has been picked', () => {
		const fragment = listFragment(arisan);
		expect(fragment).toMatch(/^list=[\w+-]+$/);
		expect(listFromFragment(`#${fragment}`)).toEqual({
			name: arisan.name,
			entries: arisan.entries
		});
	});

	it('opens nothing from another fragment, or a broken one', () => {
		expect(listFromFragment('#bill=abc')).toBeUndefined();
		expect(listFromFragment('#list=garbage')).toBeUndefined();
		expect(listFromFragment('')).toBeUndefined();
	});
});
