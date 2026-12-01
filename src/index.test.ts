import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { markRecent, RECENT_SHOWN, TOOLS } from '#lib/tools.js';

// The index leads with the tools opened lately before it's drawn: static/theme.js reads their ids
// and marks the root, and app.css moves those fields to the front. Both name every tool, so a tool
// added to Flint has to be added to them too, or it could never lead.

const ids = TOOLS.map((tool) => tool.id);

describe('the tools opened lately, before the index is drawn', () => {
	it('are read for every tool by static/theme.js', () => {
		const script = readFileSync('static/theme.js', 'utf8');
		const listed = script.match(/const tools = \[([^\]]*)\]/)?.[1] ?? '';
		expect(listed.match(/'([^']+)'/g)?.map((id) => id.slice(1, -1))).toEqual(ids);
	});

	it('move every tool to the front, at each position shown', () => {
		const css = readFileSync('src/app.css', 'utf8');
		for (let position = 1; position <= RECENT_SHOWN; position++)
			for (const id of ids)
				expect(css).toContain(`:root[data-recent${position}='${id}'] [data-tool='${id}']`);
	});

	it('show every tool in the header, at each position shown', () => {
		const css = readFileSync('src/app.css', 'utf8');
		for (let position = 1; position <= RECENT_SHOWN; position++)
			for (const id of ids)
				expect(css).toContain(
					`:root[data-recent${position}='${id}'] .header-tool[data-tool='${id}']`
				);
	});

	it('are put on the root after a tool is opened, and taken off when there are fewer', () => {
		const attributes = new Map<string, string>();
		const root = {
			setAttribute: (name: string, value: string) => attributes.set(name, value),
			removeAttribute: (name: string) => attributes.delete(name)
		} as unknown as HTMLElement;
		markRecent(['pick', 'qr-code', 'pdf'], root);
		expect(Object.fromEntries(attributes)).toEqual({
			'data-recent1': 'pick',
			'data-recent2': 'qr-code',
			'data-recent3': 'pdf'
		});
		markRecent(['images'], root);
		expect(Object.fromEntries(attributes)).toEqual({ 'data-recent1': 'images' });
	});
});
