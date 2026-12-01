// The tools opened lately on this device, shared by the header, the index and "All tools". Only
// their ids are kept, in this browser's local storage (RECENT_KEY), newest first; storage that's
// blocked or full keeps nothing, and the list lives in memory for this visit only. Each change is
// also put on the page's root (markRecent), where the rules in app.css read it.

import { markRecent, readRecent, RECENT_KEY, withOpened, type ToolId } from './tools';

export const opened = $state({ tools: [] as ToolId[] });

/** What's kept, read again: another tab may have opened a tool meanwhile. */
export function readOpened(): ToolId[] {
	try {
		opened.tools = readRecent(localStorage.getItem(RECENT_KEY));
	} catch {
		// Nothing kept: the list stays as it was in memory.
	}
	markRecent(opened.tools);
	return opened.tools;
}

/** A tool's page was reached: it moves to the front. */
export function noteOpened(id: ToolId) {
	readOpened();
	opened.tools = withOpened(opened.tools, id);
	try {
		localStorage.setItem(RECENT_KEY, JSON.stringify(opened.tools));
	} catch {
		// Nowhere to keep it: see above.
	}
	markRecent(opened.tools);
}
