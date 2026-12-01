// Everything the site says, in one place, so the copy can be reviewed without reading markup.
// It's public copy in Itrium's voice: "we", plain words, no abbreviations. See the brand brief.

import type { Does, Kind, Problem } from './qr-code';
import type { ChatProblem } from './whatsapp';

export const SITE_URL = 'https://flint.itrium.id';
export const MAIN_SITE_URL = 'https://itrium.id';
export const EMAIL = 'hello@itrium.id';
export const SECURITY_EMAIL = 'security@itrium.id';
export const GITHUB_URL = 'https://github.com/itriumid';
export const SOURCE_URL = 'https://github.com/itriumid/flint';

/** The collection's name: flint was what people made their first tools from. */
export const NAME = 'Flint';
/** After each page's own name in its title. */
export const TITLE_SUFFIX = ` · ${NAME}`;
export const TITLE = `${NAME}: free tools from Itrium`;
export const DESCRIPTION =
	'Flint is a set of small, free tools from Itrium. No account, no advertisements, it works offline, and what you type stays on your device unless you share it.';

export const HEADING = NAME;

/** The header's link to the main site, and the footer's lockup, for screen readers. */
export const ABOUT_ITRIUM = 'About Itrium';
export const MADE_BY = 'Flint is made by Itrium';

/** The footer's theme choice. */
export const THEME = { legend: 'Theme', system: 'System', light: 'Light', dark: 'Dark' };

// Above the tools, for someone who was in the middle of a bill: from what this browser already
// keeps (the draft in this tab, the bills this device shared). Nothing new is kept.
export const IN_PROGRESS = {
	shared: (count: number) =>
		count === 1
			? 'You shared a bill from this device in the last 30 days.'
			: `You shared ${count} bills from this device in the last 30 days.`,
	openIt: 'Open it',
	openLatest: 'Open the latest',
	/** At the Split bill place on the index while a bill is in progress in this tab: that bill. */
	draft: (people: number, items: number, total?: string) =>
		`Your bill in progress: ${people} ${people === 1 ? 'person' : 'people'}, ${items} ${items === 1 ? 'item' : 'items'}${total ? `, ${total}` : ''}.`,
	continue: 'Continue your bill'
};

/** When a new version of Flint is installed and waiting: said at the top, with the way to it. */
export const UPDATE = {
	ready: 'A new version of Flint is ready.',
	action: 'Update',
	later: 'Later'
};

/** The header's links between the tools, on every page. */
export const NAV = {
	label: 'Tools',
	allTools: 'All tools',
	/** "All tools", opened: its heading, its search and what it says when nothing matches. */
	menuHeading: 'All tools',
	close: 'Close',
	search: 'Find a tool, or what you need done',
	recent: 'Opened lately',
	aToZ: 'A to Z',
	noMatch: (typed: string) => `No tool for \u201c${typed}\u201d yet.`,
	/** Pressed from the keyboard: "/" opens "All tools" on any page. */
	shortcut: 'Press / on any page to open this list.',
	splitBill: 'Split bill',
	whatsapp: 'WhatsApp',
	qrCode: 'QR code',
	images: 'Resize images',
	pdf: 'Combine PDFs',
	pick: 'Pick at random',
	password: 'Make a password'
};

// The index: every tool as a field of the same size, saying what it does and what leaves it before
// anyone presses its start. Under them, what never leaves.
export const INDEX = {
	intro: 'Free tools that work on your device and keep what you type there.',
	/** The starts, one in each tool's field: equal, since the tools are peers. */
	starts: {
		splitBill: 'Split a bill',
		whatsapp: 'Chat with a number',
		qrCode: 'Make a code',
		images: 'Resize an image',
		pdf: 'Combine PDFs',
		pick: 'Pick a name',
		password: 'Make a password'
	},
	leavesHeading: 'What leaves it',
	leaves: {
		splitBill: 'Only a bill you share, encrypted. Deleted 30 days after the last share.',
		whatsapp: 'A chat you open, sent to WhatsApp with the number and message you typed.',
		qrCode: 'Nothing. The code is made on your device, and the file stays there.',
		images: 'Nothing. Your images are changed on your device and saved there.',
		pdf: 'Nothing. Your files are put together on your device and saved there.',
		pick: 'Nothing. Names are drawn on your device, and your lists are kept there.',
		password: 'Nothing. Passwords are made on your device and never kept.'
	},
	stays: {
		heading: 'Nothing else leaves',
		facts: [
			'What you type, your bill in progress, your lists of names, your theme and the tools you opened lately stay on this device.',
			'No cookies, no analytics, no trackers.',
			'With no connection, every tool still opens.'
		]
	}
};
export const SOURCE_LABEL = 'Read the source';

export const NO_TRACKING =
	'This site has no cookies, no analytics and no trackers. What you type stays in your browser.';
// On Split bill, where sharing a bill is the one thing that reaches us.
export const NO_TRACKING_BILLS =
	'This site has no cookies, no analytics and no trackers. What you type stays in your browser, unless you share a bill, and then we only ever see it encrypted.';

export const WHATSAPP = {
	path: '/whatsapp-click-to-chat' as const,
	name: 'WhatsApp click-to-chat',
	description:
		'Make a WhatsApp click-to-chat link from any phone number, with a message already typed if you like. Spaces and symbols are removed for you.',
	introduction: 'Paste a phone number as it is, and get a link that opens a chat with it.',
	/** On the index and in "All tools": what the tool does. */
	line: 'Message a number without saving it.',
	hint: 'A number that starts with + or 00 already has its country, so we use it as it is.',
	/**
	 * In the empty number field, for Indonesia: the shape people write, leading 0 included (it can
	 * stay), with x for the digits so it's plainly an example and nobody's number.
	 */
	placeholder: '0812-xxxx-xxxx',
	problems: {
		'too-short': "That's too short for a phone number there. Check you have every digit.",
		'too-short-letters':
			"That's too short once the letters are left out. Type the number in digits.",
		'too-long':
			"That's too long for a phone number there. Check the country is right, and its code isn't in the number twice.",
		'too-many-digits':
			"That's more digits than any phone number has: 15 at most, country code included.",
		'area-code': 'Add the area code too.',
		several: 'That looks like more than one number. Make a link for one at a time.',
		'no-digits': "There's no number here yet. Type the phone number's digits."
	},
	/** Where the message field goes, until it's asked for: most people don't send one. */
	addMessage: 'Add a message',
	/** Beside the message field's label: empties it and puts "Add a message" back. */
	removeMessage: 'Remove the message',
	/** Under a number typed with its country code twice: puts it in once. */
	useFixed: (number: string) => `Use ${number}`,
	/** Under the field, as soon as the number reads as one: the number, as the link will have it. */
	reads: (number: string, country: string) => `= ${number}${country ? `, ${country}` : ''}`,
	result: {
		heading: 'Your link',
		copy: 'Copy link',
		copied: 'Copied',
		/** Under the result, for screen readers as much as anyone: what pressing Copy link did. */
		linkCopied: 'Link copied.',
		copyFailed: "We couldn't copy it. Here's the link to select and copy yourself:",
		empty: 'Enter a phone number and the link appears here.',
		lettersDropped: 'We left out the letters and kept the digits: check this is the number.',
		extension: (extension: string) =>
			`We left off the extension (${extension}): WhatsApp can't dial one.`,
		short: "That's shorter than most numbers there. Check you have every digit.",
		useIt: 'Opens a chat with this number.',
		/** Under it: the chat link without any message, handed to the QR code tool to print. */
		makeQr: 'Make a QR code for this number'
	}
};

/** What scanning a code does, in one sentence: under "Your code", and the code's name. */
function codeDoes(does: Does): string {
	switch (does.kind) {
		case 'website':
			return `Opens the website ${does.host}.`;
		case 'text':
			return 'Shows this text.';
		case 'wifi':
			return does.open
				? `Joins the Wi-Fi network ${does.name}, which has no password.`
				: `Joins the Wi-Fi network ${does.name}, password included.`;
		case 'contact':
			return `Saves ${does.name} as a contact.`;
		case 'email':
			return `Starts an email to ${does.address}.`;
		case 'phone':
			return `Calls ${does.number}.`;
	}
}

export const QR_CODE = {
	path: '/qr-code' as const,
	name: 'QR code',
	description:
		'Make a QR code from a link or any text, or for a Wi-Fi network, a contact, an email or a phone call. Made on your device, saved as PNG or SVG, and it never expires.',
	introduction:
		'Paste a link or any text, and get a code that opens it. It holds exactly what you typed, so it never expires.',
	/** On the index and in "All tools": what the tool does. */
	line: 'A code for a link, a Wi-Fi network or a contact.',
	/** Each kind's name, on the shelf and over its fields. */
	kinds: {
		text: 'A link or text',
		wifi: 'Wi-Fi network',
		contact: 'Contact',
		email: 'Email',
		phone: 'Phone call'
	} satisfies Record<Kind, string>,
	/** Beside each kind on the shelf: what its code is for. */
	kindsFor: {
		text: 'A website, a menu, a note',
		wifi: 'Guests join without typing',
		contact: 'Saves you to their phone',
		email: 'Starts an email to you',
		phone: 'Calls a number'
	} satisfies Record<Kind, string>,
	/** Over the shelf, while a link or text is the code, and while another kind is. */
	shelf: 'Something other than a link',
	shelfElse: 'Something else',
	fields: {
		text: 'Link or text',
		wifiName: 'Network name',
		wifiPassword: 'Password',
		wifiPasswordHint: 'Leave it empty for a network without one.',
		contactName: 'Name',
		contactPhone: 'Phone number',
		contactEmail: 'Email',
		contactWebsite: 'Website',
		emailAddress: 'Email address',
		emailSubject: 'Subject',
		emailBody: 'Message',
		phoneNumber: 'Phone number',
		country: 'Country'
	},
	optional: '(optional)',
	/** Under the field before anything's typed: what phones do with what's in a code. */
	hint: 'Phones open a link in their browser, and show anything else as text.',
	/** Under a web address typed without https://: phones show it as text, or search for it. */
	noScheme: 'Phones show this as text, not a website, without https:// in front.',
	useScheme: 'Add https://',
	problems: {
		'too-long': (over: number) =>
			`That's more than one code can hold, by about ${over.toLocaleString('en')} characters. Shorten it, or put it on a web page and make a code for the link.`,
		'not-an-email':
			"That isn't an email address yet: it needs a name, an @ and a domain, like name@example.com.",
		/** A phone number that can't be one: said as WhatsApp click-to-chat says it. */
		phone: (reason: ChatProblem) => WHATSAPP.problems[reason]
	} satisfies Record<Problem, unknown>,
	heading: 'Your code',
	empty: 'Your code appears here as you type.',
	/** In its place while what's typed has a problem: said beside the empty code. */
	blocked: 'Your code appears here once the problem above is fixed.',
	does: codeDoes,
	check: 'Scan it once before you print it.',
	savePng: 'Save as PNG',
	saveSvg: 'Save as SVG',
	saved: (file: string) => `Look for ${file} in your downloads.`,
	/** Under the saves, when one is pressed before there's a code. */
	nothingYet: "There's no code to save yet: type what it should open first.",
	alt: (does: Does) => `QR code. ${codeDoes(does)}`
};

/** Items by name: up to three, then how many more. */
function itemList(names: string[]): string {
	const shown = names.length > 3 ? names.slice(0, 3) : names;
	const more = names.length - shown.length;
	if (more > 0) return `${shown.join(', ')} and ${more} more`;
	if (shown.length > 1) return `${shown.slice(0, -1).join(', ')} and ${shown.at(-1)}`;
	return shown[0] ?? 'Items';
}

export const SPLIT_BILL = {
	path: '/split-bill' as const,
	name: 'Split bill',
	/**
	 * Below 1024px the bill is made in three steps, one on screen at a time: their names in the bar
	 * at the top, and the plain way on at the bottom. Calm words: nobody "owes" anyone here.
	 */
	steps: {
		label: 'Steps',
		names: ["Who's here", 'What you had', "Everyone's share"],
		next: 'Next',
		people: (count: number) => `${count} ${count === 1 ? 'person' : 'people'}`
	},
	description:
		'Split a bill fairly: add the people and the items, tag who had what, add tax and service, and share the result as a short link. Shared bills are encrypted, and only people with the link can open them.',
	introduction:
		'Tag who had what, and we work out a fair share for each person, tax and service included.',
	/** On the index and in "All tools": what the tool does. */
	line: 'Tag who had what; tax and service included.',
	privacy:
		"A shared bill waits on our server for 30 days after it was last shared, encrypted with a key that is only in the link, so we can't read it. Whoever shared it can update it or delete it, on the same device.",
	sharing: {
		opening: 'Opening the shared bill…',
		gone: "This shared bill isn't here anymore. Shared bills are kept for 30 days, and whoever shared one can delete it sooner.",
		opened: 'Bill opened.',
		sharedAt: (when: string) => `Shared ${when}`,
		updatedAt: (when: string) => `Updated ${when}`,
		unreachable:
			"We couldn't reach our server to open this bill. Check your connection, then try again.",
		broken:
			"This link looks incomplete, so we can't open the bill. Ask whoever sent it to copy it again.",
		retry: 'Try again',
		/** By the share buttons, while something's untagged, with "Show it" to go to it. */
		showIt: 'Show it',
		startNew: 'Start a new bill',
		/** On the button itself for a few seconds after a press: where the press was. */
		copiedButton: 'Copied',
		copied: 'Link copied. Anyone with it can open this bill for 30 days.',
		copiedUpdated:
			"Link copied. It's the same link as before, and it now opens this version for 30 days.",
		copiedNew: "Link copied. It's a new link: the one from before still shows the bill as it was.",
		copiedLong:
			"We couldn't reach our server, so we copied a long link that holds the whole bill. Make sure it's pasted in full.",
		copyFailed: "We couldn't copy it. The link is in your address bar now: copy it from there.",
		deleted: "Deleted. The link doesn't open this bill anymore.",
		deleteFailed: "We couldn't delete it. Check your connection, then try again.",
		deleteQuestion: 'Delete the shared copy? The link stops working for everyone.',
		textCopied: 'Copied. Paste it in your group chat.',
		textCopyFailed: "We couldn't copy it. Copy the text below instead.",
		shareFailed: "We couldn't share it. Use Copy as text instead."
	},
	// For someone who opened a bill shared with them: their share first, the editor one press away.
	sharedWithYou: {
		/** Under the title, in place of how to make a bill: what this one is. */
		introduction: (total: string, payer?: string) =>
			`A bill shared with you: ${total} in all${payer ? `, paid by ${payer}` : ''}.`,
		line: "Find your name, and tap it to see what's in your share.",
		makeChanges: 'Make changes',
		note: 'Changes stay on this device until you share the bill again.',
		copyLink: 'Copy the link',
		copied: 'Link copied.'
	},
	// The split as text, for a group chat.
	text: {
		total: 'Total',
		unshared: "Not in anyone's share",
		to: (name: string) => `to ${name}`,
		getsBack: (amount: string) => `paid the bill, gets ${amount} back`
	},
	// Next to a button that can't be pressed yet: why.
	missing: {
		personName: 'Type a name first.',
		itemNameAndPrice: 'Type the item and its price first.',
		itemName: 'Type the item first.',
		itemPrice: 'Type the price first.'
	},
	// The split: what each person hands over, and to whom.
	split: {
		paidBy: 'Who paid?',
		nobody: 'No one yet',
		paidTheBill: 'Paid the bill',
		comesBack: 'comes back',
		nothingTagged: 'Nothing tagged yet',
		to: (name: string) => `To ${name}`,
		ordered: (amount: string) => `Ordered ${amount}`,
		roundUp: 'Round shares up',
		noRounding: 'No',
		roundTo: (amount: string) => `To ${amount}`,
		extraToPayer: (extra: string, name: string) =>
			`Rounding up adds ${extra}, which ${name} gets back.`,
		extraOnTop: (extra: string) => `Rounding up adds ${extra} on top of the total.`,
		empty: 'Add the items from the bill, and the split shows here as you go.',
		// In a row opened to what's in the share, after the items.
		charges: 'Charges and adjustments',
		roundedUp: 'Rounded up',
		// For whoever paid, ending their row: what comes back from the rest's rounding, what they
		// cover while it's nobody's, and what they're out once everyone has paid them.
		roundingBack: 'Rounding from the others',
		unsharedOnPayer: (name: string) => `Not in anyone's share, on ${name} for now`,
		paysInTheEnd: (name: string) => `${name} pays in the end`,
		paidLessBack: (paid: string, name: string, back: string) =>
			`That's the ${paid} ${name} paid, less the ${back} that comes back.`
	},
	// After removing someone or something: one tap took it, one tap brings it back.
	removed: (name: string) => `Removed ${name}.`,
	/** After "Nobody" clears who had an item, with Undo beside it like a removal. */
	clearedWho: (name: string) => `Cleared who had ${name}.`,
	// What only they had leaves the split, and that's money someone has to notice.
	removedPerson: (name: string, shared: number, alone?: string) => {
		const theShared =
			shared === 1 ? 'the item they shared is' : `the ${shared} items they shared are`;
		if (alone && shared) {
			return `Removed ${name}. What only they had, ${alone}, isn't in anyone's share now, and ${theShared} split among the others.`;
		}
		if (alone) return `Removed ${name}. What only they had, ${alone}, isn't in anyone's share now.`;
		if (shared) {
			return `Removed ${name}. ${theShared.charAt(0).toUpperCase()}${theShared.slice(1)} now split among the others.`;
		}
		return `Removed ${name}.`;
	},
	// Once the bill has items, the form for one more waits behind this.
	addByHand: 'Add an item by hand',
	// Behind it in the Charges card: what only some receipts say.
	moreOnReceipt: 'More on the receipt',
	moreOnReceiptHint: 'Prices with tax, discounts, rounding',
	undo: 'Undo',
	/** Each item's group of names, for screen readers: which item the names are for. */
	whoHad: (item: string) => `Who had ${item}?`,
	/** Read before a folded item's line, which opens it: "Change who had Nasi Goreng · Ayu". */
	changeWhoHad: 'Change who had',
	/** At the top of the page after "Yes, clear". */
	cleared: 'Cleared.',
	/** Read after the running total's untagged amount, which a press takes to the item. */
	goToUnshared: "Go to the first item that's in nobody's share",
	/**
	 * The split's note on what nobody's tagged to, with the one amount every other place gives it:
	 * their part of the total, tax and service included.
	 */
	untagged: (names: string[], amount: string) =>
		`${itemList(names)} ${names.length === 1 ? "isn't" : "aren't"} tagged or counted for anyone, so ${amount} of the total is left out of the shares.`,
	/**
	 * For a friend reading a shared bill: what's in nobody's share, as a fact, named, since they
	 * may be the one who had it.
	 */
	unsharedCovered: (names: string[], amount: string, payer: string) =>
		`${itemList(names)} (${amount}) ${names.length === 1 ? "isn't" : "aren't"} in anyone's share: ${payer} covers ${names.length === 1 ? 'it' : 'them'} for now.`,
	unsharedLeftOut: (names: string[], amount: string) =>
		`${itemList(names)} (${amount}) ${names.length === 1 ? "isn't" : "aren't"} in anyone's share, so ${names.length === 1 ? "it's" : "they're"} left out of everyone's share.`,
	/** After the untagged items, once someone's paid: who's out of pocket for them meanwhile. */
	coversForNow: (payer: string) => `${payer} covers it for now.`,
	// What an amount field says under it as it's typed: what we read, or why we can't.
	amounts: {
		reads: (amount: string) => `= ${amount}`,
		/** With a quantity: the line the bill gets, so a line total typed as "each" shows. */
		readsTimes: (quantity: number, each: string, line: string) =>
			`= ${quantity} × ${each} = ${line}`,
		unreadable: "We can't read this amount. Use digits, with dots or commas if you like.",
		noCents: 'This currency has no cents. Leave them off.',
		zero: 'Enter an amount above zero.',
		negativePrice: "A price can't be below zero.",
		negativeDiscount: 'Leave out the minus. A discount always comes off.',
		negativeAdjustment: 'Leave out the minus, and choose below whether it takes off or adds.'
	},
	scanning: {
		open: 'Scan or paste a receipt',
		photo: 'Photo of the receipt (optional)',
		photoHint:
			'Pick a photo to see it here, then press and hold its text to copy it. The photo stays on your device.',
		photoAlt: 'The receipt photo you picked',
		field: 'Receipt text',
		hint: 'On an iPhone, tap the box and choose Scan Text to read the receipt with your camera. Or copy the text from a photo with Live Text or Google Lens, and paste it here. It stays in your browser.',
		read: 'Read the receipt',
		cancel: 'Cancel',
		review: 'Check what we read',
		nothing:
			"We couldn't find any items in that text. Check it's the whole receipt, or add the items by hand.",
		check: 'Check this',
		quantity: (count: number) =>
			`${count} of these on the receipt: count who had how many once it's in the bill.`,
		rates: (service: number, tax: number, onService: boolean) =>
			`Service ${service}% and tax ${tax}%${onService ? ', charged on service too' : ''}.`,
		ratesUntilNow: (service: number, tax: number) =>
			`Until now the bill had service ${service}% and tax ${tax}%.`,
		noRates:
			"We couldn't work out tax and service from this receipt, so your settings stay as they are.",
		matches: "The items match the receipt's subtotal.",
		itemsOff: (difference: string, less: boolean) =>
			`The items add up to ${difference} ${less ? 'less' : 'more'} than the receipt's subtotal. Check the marked prices.`,
		totalOff: (ours: string, theirs: string) =>
			`This comes to ${ours}, but the receipt says ${theirs}.`,
		missingPrice: 'Fill in every price first, or remove the lines that have none.',
		removeUnpriced: 'Remove the lines without a price',
		add: 'Add to the bill',
		itemsStay: (count: number) =>
			`The ${count === 1 ? 'item' : `${count} items`} already on the bill stay: these are added after them.`
	},
	// Shown only when someone asks, behind an ⓘ next to the setting they explain.
	explanations: {
		counting:
			"Tagging people shares an item evenly. Counting is for when people had different numbers of it: each pays for their own, and any nobody's counted for show up as not in anyone's share.",
		unsure:
			"Text recognition sometimes misreads a number, or puts a price next to the wrong item. We mark what we couldn't check against the receipt's own totals.",
		taxIncluded:
			"For prices marked nett, or 'tax included'. We note the tax but don't add it again. Service usually comes included too, so we tick that as well. Untick it if the receipt adds service on top.",
		taxOnService:
			"Some restaurants charge tax on the subtotal plus service, so the bill comes out a little higher. When prices already include tax, there's no tax left to charge on service, so this turns off when you tick 'Prices include tax'.",
		adjustments:
			"Discounts come off before tax and service. Rounding and anything else land on the total after them. Everyone shares them by what they ordered, unless one is just for some people: then it's split evenly among them."
	}
};

// The searchable lists (countries, currencies): what's shown when nothing matches, and what a
// screen reader hears as the list changes.
export const SEARCH = {
	noMatch: 'No match',
	count: (shown: number) =>
		shown === 0 ? 'No matches' : shown === 1 ? '1 choice' : `${shown} choices`
};

// Bigger things from us that run in the browser too, on sites of their own: their data lives
// in the browser, and a site of its own keeps it apart from everything else.
export const ELSEWHERE_HEADING = 'Bigger tools, on sites of their own';
export const ELSEWHERE = [
	{
		name: 'Amber',
		url: 'https://amber.itrium.id',
		label: 'Open Amber'
	}
];

export const IMAGES = {
	path: '/resize-and-convert-images' as const,
	name: 'Resize and convert images',
	description:
		'Make photos smaller to fit a limit, like under 200 KB, or change their format to JPEG, WebP or PNG. Several at once, on your device: nothing is uploaded, and location details are left out.',
	introduction:
		'Make photos smaller to fit a limit, or change their format. Nothing is uploaded: your images are changed on this device.',
	/** On the index and in "All tools": what the tool does. */
	line: 'Make a photo smaller, or change its format.',
	target: {
		label: 'Make each image under',
		hint: 'The size the form or site asks for. Leave it empty to keep each image as large as it is.',
		units: { KB: 'KB', MB: 'MB' },
		unitsLabel: 'Unit'
	},
	format: {
		label: 'Save as',
		jpeg: 'JPEG',
		webp: 'WebP',
		png: 'PNG',
		same: 'Keep the format'
	},
	details: {
		keep: 'Keep location and camera details',
		/** Under the box, saying what that means either way, in one line so nothing moves. */
		removed: 'Left out: where and when each photo was taken, and the camera.',
		kept: 'Kept as they were, location included: anyone you send these to can see them.'
	},
	more: {
		label: 'More control: width, height, quality',
		width: 'Width at most',
		height: 'Height at most',
		pixels: 'pixels',
		quality: 'Quality',
		/** In place of the quality slider while there's a size to fit: the quality is found. */
		qualityFound: 'With a size to fit, the quality is worked out for each image.'
	},
	images: {
		heading: 'Your images',
		add: 'Add images',
		addMore: 'Add more',
		empty: 'Add one or more images: photos, screenshots, scans. They stay on this device.',
		drop: 'Or drop them here.',
		working: 'Working…',
		remove: 'Remove',
		save: 'Save',
		/** The one pink action: "Save it" for one image, "Save all 3" for more. */
		saveAll: (count: number) => (count === 1 ? 'Save it' : `Save all ${count}`),
		/** For a screen reader, what each row is. */
		row: (name: string) => `${name}`
	},
	notes: {
		tooBig: (size: string) => `The smallest it would go is ${size}.`,
		transparent: 'Its see-through parts are white in a JPEG.',
		larger: 'This copy is larger than the original.',
		notOpened: "This browser can't open this file as an image.",
		noDetails: 'It had no location or camera details to keep.'
	},
	saved: (name: string) => `Look for ${name} in your downloads.`,
	savedAll: (count: number) => `Look for the ${count} images in your downloads.`,
	/** Under Save all, before it's pressed, where it opens the share sheet. */
	shareHint: 'Save all opens the share sheet: choose Save Images to keep them in your photos.',
	shared: 'Shared.'
};

export const PDF = {
	path: '/combine-and-shrink-pdfs' as const,
	name: 'Combine and shrink PDFs',
	description:
		'Put PDFs, scans and photos into one PDF, turn, move or remove pages, and make it fit a limit, like under 1 MB. On your device: nothing is uploaded.',
	introduction:
		'Put PDFs and photos into one file, change the pages, and make it smaller. Nothing is uploaded: your files are put together on this device.',
	/** On the index and in "All tools": what the tool does. */
	line: 'Put PDFs and photos into one file, and make it smaller.',
	target: {
		label: 'Make it under',
		/** With each page saved on its own, the size is for each file. */
		labelEach: 'Make each page under',
		hint: 'The size the form or site asks for. Leave it empty to keep every page as it is.',
		units: { KB: 'KB', MB: 'MB' },
		unitsLabel: 'Unit'
	},
	saveAs: {
		label: 'Save as',
		one: 'One PDF',
		each: 'Each page on its own'
	},
	details: {
		keep: "Keep the files' details",
		/** Under the box, saying what that means either way, in one line so nothing moves. */
		removed:
			'Left out: titles, authors, dates, the apps that made them, and where photos were taken.',
		kept: 'Kept from the first PDF and each photo, location included: anyone you send it to can see them.'
	},
	password: {
		label: 'Password to open it',
		none: 'None',
		keep: 'The one it had',
		new: 'A new one',
		field: 'New password',
		hints: {
			none: 'Anyone with the file can open it.',
			keep: (name: string) => `It opens with the password ${name} had.`,
			new: "Only this password opens it. It never leaves this device, so we can't recover it for you.",
			empty: 'Type the new password first.'
		}
	},
	pages: {
		heading: 'Your pages',
		add: 'Add PDFs or photos',
		addMore: 'Add more',
		empty: 'Add PDFs, scans or photos, in any order. They stay on this device.',
		drop: 'Or drop them here.',
		reading: 'Reading…',
		turn: 'Turn',
		remove: 'Remove',
		/** What a page is, for a screen reader: its place, and the file it came from. */
		page: (number: number, file: string) => `Page ${number}, from ${file}`,
		/** Pressing a page lifts it, to be put down before another. */
		lift: 'Press to move it.',
		/** Over the pages, while none is lifted. */
		howToMove: 'Press a page to move it.',
		/** While a page is lifted: what each other page and the end do. */
		moving: (number: number) => `Now press where page ${number} goes.`,
		putBefore: (number: number) => `Put it before page ${number}`,
		putAtEnd: 'Put it at the end',
		cancel: 'Cancel'
	},
	locked: {
		/** A PDF that needs a password, where its pages would be. */
		needs: (name: string) => `${name} needs its password.`,
		label: 'Password',
		open: 'Open',
		wrong: "That password didn't open it.",
		note: "It's used on this device only. The saved PDF has no password unless you give it one."
	},
	notes: {
		notOpened: (name: string) => `This browser can't open ${name} as a PDF or a photo.`,
		damaged: (name: string) => `${name} is damaged: its pages go in as pictures.`,
		/** With a size to fit: which pages became pictures, typed pages being left as they are. */
		pictures: (pages: string) => `Going in as pictures, to make it smaller: ${pages}.`,
		/** Typed pages whose photos were made smaller: their text is kept. */
		photos: (pages: string) => `Photos made smaller, the text kept as it is: ${pages}.`,
		typedOnly: "Its pages are typed text, which can't be made smaller here.",
		failed: "These pages couldn't be put into one file. Try removing the last file you added."
	},
	/** "pages 2, 3 and 5", for the note above. */
	pageList: (numbers: number[]) =>
		numbers.length === 1
			? `page ${numbers[0]}`
			: `pages ${numbers.slice(0, -1).join(', ')} and ${numbers.at(-1)}`,
	result: {
		pages: (count: number) => (count === 1 ? '1 page' : `${count} pages`),
		files: (count: number) => (count === 1 ? '1 file' : `${count} files`),
		was: (size: string) => `Was ${size}.`,
		/** In place of "Was", when even the smallest it would go is over the limit. */
		over: (limit: string, size: string) => `Over ${limit}: the smallest it would go is ${size}.`,
		working: 'Working…',
		save: 'Save',
		saveEach: (count: number) => (count === 1 ? 'Save it' : `Save all ${count}`)
	},
	/** Added to the first file's name when several are put into one: "surat-combined.pdf". */
	combined: 'combined',
	saved: (name: string) => `Look for ${name} in your downloads.`,
	savedAll: (count: number) => `Look for the ${count} PDFs in your downloads.`,
	/** Under Save, before it's pressed, where it opens the share sheet. */
	shareHint: 'Save opens the share sheet: choose Save to Files to keep it.',
	shared: 'Shared.'
};

export const PICK = {
	path: '/pick-at-random' as const,
	name: 'Pick at random',
	description:
		'Pick a name from a list, put everyone in order or split them into groups, fairly. Draw numbers, roll dice or flip a coin. On your device: nothing is sent.',
	introduction:
		'Pick from a list of names, as often as you like, fairly. Your lists stay on this device.',
	/** On the index and in "All tools": what the tool does. */
	line: 'Pick a name, an order or groups, fairly.',
	/** The stage, where what's drawn lands. */
	stage: {
		/** For screen readers: what the stage is. */
		label: 'The pick',
		noNames: 'Add a few names, then see who it is.',
		ready: 'Who will it be?',
		readyElse: 'Ready when you are.',
		/** Under a single pick. */
		fromList: (list: string) => `Picked from ${list}.`,
		/** A list given no name of its own is left unnamed here. */
		round: (round: number, list: string) =>
			list ? `Round ${round} of ${list}.` : `Round ${round}.`,
		stillToGo: (count: number) =>
			count === 0
				? 'Everyone has been picked.'
				: count === 1
					? '1 still to go.'
					: `${count} still to go.`,
		several: (count: number) => (count === 1 ? '1 picked' : `${count} picked`),
		order: 'In this order',
		group: (number: number) => `Group ${number}`,
		skip: 'Show them all',
		/** What a screen reader hears once the draw lands, and nothing before. */
		announce: (result: string) => `Picked: ${result}.`
	},
	names: {
		label: 'Names',
		placeholder: 'Andi\nBudi\nCitra',
		hint: 'One a line, or between commas. Numbers and bullets from a copied list are taken off.',
		count: (count: number) => (count === 1 ? '1 name' : `${count} names`),
		repeated: (count: number) =>
			count === 1
				? "A name was there twice: it's in once."
				: `${count} names were there twice: each is in once.`,
		inList: 'in',
		edit: 'Edit',
		done: 'Done'
	},
	chances: {
		add: 'Give someone more chances',
		remove: 'Everyone gets one chance',
		hint: 'A name with 3 chances is 3 times as likely to be picked.',
		label: (name: string) => `Chances for ${name}`,
		less: (name: string) => `One chance fewer for ${name}`,
		more: (name: string) => `One more chance for ${name}`
	},
	ways: {
		legend: 'How to pick',
		one: 'One',
		several: 'Several',
		order: 'Order',
		groups: 'Groups'
	},
	howMany: 'How many',
	groups: {
		legend: 'Make groups by',
		count: 'Number of groups',
		size: 'People in each',
		fewer: 'One fewer',
		more: 'One more'
	},
	leaveOut: "Leave out who's been picked",
	picked: (count: number) => (count === 1 ? '1 picked so far.' : `${count} picked so far.`),
	startOver: 'Start over',
	startedOver: 'Everyone is back in.',
	everyonePicked: "Everyone's been picked. Start over to draw from everyone again.",
	putBack: (names: string) => `Put ${names} back`,
	pick: {
		one: 'Pick',
		again: 'Pick again',
		several: (count: number) => `Pick ${count}`,
		order: 'Put in order',
		groups: 'Make groups'
	},
	fullScreen: 'Full screen',
	leaveFullScreen: 'Done',
	history: {
		show: 'Picked so far',
		hide: "Hide who's been picked",
		round: (round: number) => `Round ${round}`,
		none: 'Nobody yet.'
	},
	lists: {
		heading: 'Your lists',
		show: 'Your lists',
		hide: 'Hide your lists',
		/** A list given no name of its own is called by its first names. */
		untitled: (names: string[]) =>
			names.length === 0
				? 'A new list'
				: names.length <= 3
					? names.length === 1
						? names[0]
						: `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
					: `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`,
		nameLabel: 'Name of this list',
		namePlaceholder: 'Arisan, Team, Raffle…',
		names: (count: number) => (count === 1 ? '1 name' : `${count} names`),
		left: (left: number, all: number) => `${left} of ${all} still to go`,
		current: 'Open',
		new: 'New list',
		forget: 'Forget this list',
		forgetAll: 'Forget all lists',
		forgotten: (name: string) => `Forgot ${name}.`,
		forgottenAll: 'Forgot all your lists.',
		undo: 'Undo',
		kept: "Your lists are kept in this browser, on this device only, and never sent anywhere: each list's name, its names and chances, and who's been picked from it. Forget one under Your lists, or all of them here."
	},
	share: {
		action: 'Share this list',
		copied: "Link copied. It carries the names and chances, not who's been picked.",
		failed: "We couldn't copy it. Here's the link to select and copy yourself:",
		opened: (name: string) => `Opened ${name} from a link, and kept it with your lists.`
	},
	fair: "Every name has the same chance unless you give someone more, drawn with your browser's own random numbers, the kind used for passwords.",
	kinds: {
		names: 'Names',
		numbers: 'Numbers',
		dice: 'Dice',
		coin: 'A coin'
	},
	kindsFor: {
		names: 'Pick from a list',
		numbers: 'Between two numbers',
		dice: 'Up to ten at once',
		coin: 'Heads or tails'
	},
	shelf: 'Something other than names',
	shelfElse: 'Something else',
	numbers: {
		from: 'From',
		to: 'To',
		count: 'How many',
		repeats: 'A number can come up twice',
		draw: 'Draw',
		problems: {
			'not-whole': 'Use whole numbers.',
			'too-large': 'Keep each number within a billion either side of zero.',
			'too-many': 'Draw from 1 to 1,000 numbers at a time.',
			'not-enough':
				"There aren't that many numbers in the range. Draw fewer, or let a number come up twice."
		}
	},
	dice: {
		count: 'How many dice',
		sides: 'Sides',
		roll: 'Roll',
		total: (total: number) => `Total ${total}`,
		/** For screen readers: a roll, as its dice and their total. */
		rolled: (rolls: number[], total: number) =>
			rolls.length === 1 ? `${rolls[0]}` : `${rolls.join(', ')}, total ${total}`
	},
	coin: {
		flip: 'Flip',
		heads: 'Heads',
		tails: 'Tails'
	}
};

export const PASSWORD = {
	path: '/make-a-password' as const,
	name: 'Make a password',
	description:
		"Make a strong password, a passphrase of words, a PIN or a UUID, with your browser's own random numbers. Made on your device: nothing is kept or sent.",
	introduction:
		"A strong password, ready to copy. It's made on this device and nothing keeps it: close the page and it's gone.",
	/** On the index and in "All tools": what the tool does. */
	line: 'A strong password, passphrase or PIN.',
	kinds: { password: 'Password', passphrase: 'Passphrase', pin: 'PIN', uuid: 'UUID' },
	kindsFor: {
		password: 'Letters, numbers and symbols',
		passphrase: 'Words, easy to type',
		pin: 'Numbers only',
		uuid: 'An ID for software'
	},
	shelf: 'Something other than a password',
	shelfElse: 'Something else',
	/** For screen readers, in place of the cells. */
	yours: {
		password: 'Your password',
		passphrase: 'Your passphrase',
		pin: 'Your PIN',
		uuid: 'Your UUID'
	},
	length: 'Length',
	characters: (count: number) => `${count} characters`,
	upper: 'Capital letters',
	digits: 'Numbers',
	symbols: 'Symbols',
	plain: 'Leave out look-alikes',
	plainHint: 'No 0 and O, or 1, l and I, which are easy to mix up when typed from another screen.',
	key: { digit: 'Underlined: numbers', symbol: 'Shaded: symbols' },
	strength: {
		weak: 'Weak',
		fair: 'Fair',
		good: 'Good',
		strong: 'Strong',
		veryStrong: 'Very strong'
	},
	bits: (word: string, bits: number) => `${word}: about ${bits} bits.`,
	pinNote:
		'A PIN is only as safe as the lock that stops wrong guesses: use it where a few wrong tries lock it.',
	uuidNote: 'Version 4: 122 random bits, so two are never the same in practice.',
	copy: 'Copy',
	copied: 'Copied.',
	copyFailed: "We couldn't copy it: select it above and copy it yourself.",
	another: 'Make another',
	fewer: 'One fewer',
	more: 'One more',
	/** Said to a screen reader when a new one is made: never the password itself. */
	made: {
		password: 'New password made.',
		passphrase: 'New passphrase made.',
		pin: 'New PIN made.',
		uuid: 'New UUID made.'
	},
	words: 'Words',
	separator: 'Between words',
	separators: { '-': 'Dash', '.': 'Dot', ' ': 'Space' },
	capitals: 'Capital letters',
	number: 'A number',
	language: 'Words in',
	languages: { english: 'English', indonesian: 'Bahasa Indonesia' },
	loadingWords: 'Getting the words ready…',
	wordsFailed: "We couldn't get the words. Check your connection, then press Make another.",
	credits: {
		english: {
			text: "English words from the EFF's long word list",
			license: 'CC BY 3.0',
			url: 'https://www.eff.org/dice'
		},
		indonesian: {
			text: 'Indonesian words from kbbi-diceware, based on KBBI',
			license: 'CC BY 4.0',
			url: 'https://github.com/hv2henry/kbbi-diceware'
		}
	},
	fair: "Every character and word is drawn with your browser's own random numbers, the kind used for encryption keys, and none is more likely than another."
};
