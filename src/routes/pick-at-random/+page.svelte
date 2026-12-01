<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Caution from '#lib/Caution.svelte';
	import Seo from '#lib/Seo.svelte';
	import ToolTitle from '#lib/ToolTitle.svelte';
	import { PICK, SITE_URL, TITLE_SUFFIX } from '#lib/content.js';
	import {
		clampChances,
		DICE_SIDES,
		draw,
		drawNumbers,
		flicker,
		flipCoin,
		hasExtraChances,
		makeGroups,
		MOST_CHANCES,
		MOST_DICE,
		nameSize,
		order,
		randomBelow,
		readNames,
		rollDice,
		slowingDown,
		withChances,
		type GroupBy,
		type NumbersProblem,
		type Side,
		type Sides
	} from '#lib/random.js';
	import {
		emptyList,
		forgetAll,
		listFragment,
		listFromFragment,
		loadKept,
		saveKept,
		stillIn,
		withoutLastRound,
		withRound,
		type Kept,
		type PickList
	} from '#lib/lists.js';
	import {
		actionLine,
		checkbox,
		checkRow,
		field,
		label,
		primaryButton,
		secondaryButtonOnPage,
		smallButtonOnPage
	} from '#lib/styles.js';

	type Kind = 'names' | 'numbers' | 'dice' | 'coin';
	type Way = 'one' | 'several' | 'order' | 'groups';
	const KINDS: Kind[] = ['names', 'numbers', 'dice', 'coin'];
	const WAYS: Way[] = ['one', 'several', 'order', 'groups'];

	let kind = $state<Kind>('names');
	let way = $state<Way>('one');
	let several = $state(3);
	let groupBy = $state<GroupBy>('groups');
	let groupCount = $state(2);

	// The lists, kept on this device once the page has read what was kept before (see lists.ts).
	const first = emptyList();
	let kept: Kept = $state({ lists: [first], current: first.id });
	let loaded = false;
	const list = $derived(kept.lists.find((each) => each.id === kept.current) ?? kept.lists[0]);
	const nameOf = (each: PickList) =>
		each.name || PICK.lists.untitled(each.entries.map((entry) => entry.name));
	const listName = $derived(nameOf(list));

	function save() {
		if (loaded) saveKept($state.snapshot(kept));
	}
	function change(changes: Partial<PickList>) {
		// Any other change ends the chance to undo: undoing would take it back too.
		undoable = undefined;
		kept.lists = kept.lists.map((each) =>
			each.id === kept.current ? { ...each, ...changes } : each
		);
		save();
	}

	// The names, typed or pasted. What's typed is kept as typed while the field is open, so commas
	// and new lines stay where they were put; the list takes the names read from it.
	let editing = $state(false);
	let typed = $state('');
	const read = $derived(readNames(typed));
	const showEditor = $derived(editing || list.entries.length === 0);
	function typedNames() {
		// Once typing starts, the field stays open until Done, even though the list is no longer empty.
		editing = true;
		change({ entries: withChances(readNames(typed).names, list.entries) });
	}
	async function edit() {
		typed = list.entries.map((entry) => entry.name).join('\n');
		editing = true;
		await tick();
		document.getElementById('names')?.focus();
	}
	async function done() {
		editing = false;
		await tick();
		document.getElementById('edit-names')?.focus();
	}

	// More chances for some names: out of the way until asked for, like WhatsApp's message.
	let chancesShown = $state(false);
	const extraChances = $derived(hasExtraChances(list.entries));
	function setChances(name: string, chances: number) {
		change({
			entries: list.entries.map((entry) =>
				entry.name === name ? { ...entry, chances: clampChances(chances) } : entry
			)
		});
	}
	async function showChances() {
		chancesShown = true;
		await tick();
		document.querySelector<HTMLElement>('[data-chances] button')?.focus();
	}
	async function removeChances() {
		change({ entries: list.entries.map((entry) => ({ ...entry, chances: 1 })) });
		chancesShown = false;
		await tick();
		document.getElementById('add-chances')?.focus();
	}

	// Who can be drawn: with "Leave out who's been picked", those not picked yet. An order or groups
	// always take everyone.
	const leavesOut = $derived(list.leaveOut && (way === 'one' || way === 'several'));
	const pool = $derived(leavesOut ? stillIn(list) : list.entries);
	const allPicked = $derived(leavesOut && list.entries.length > 0 && pool.length === 0);
	const pickedCount = $derived(list.entries.length - stillIn(list).length);

	// What was drawn, and how it's being shown: a name flickering before it lands, or names dealt
	// one at a time into a list or groups.
	type Result =
		| { kind: 'names'; names: string[]; round?: number; left?: number; from: string }
		| { kind: 'order'; names: string[] }
		| { kind: 'groups'; groups: string[][] }
		| { kind: 'numbers'; numbers: number[] }
		| { kind: 'dice'; rolls: number[]; total: number; sides: Sides }
		| { kind: 'coin'; side: Side };
	let result: Result | undefined = $state();
	let flickering: string | undefined = $state();
	let flickerSize: 1 | 2 | 3 | 4 | 5 = $state(1);
	let dealt = $state(Number.POSITIVE_INFINITY);
	let dealing = $state(false);
	let landing = $state(0);
	let announcement = $state('');

	let timers: ReturnType<typeof setTimeout>[] = [];
	function stopTimers() {
		for (const timer of timers) clearTimeout(timer);
		timers = [];
	}
	const later = (wait: number, then: () => void) => timers.push(setTimeout(then, wait));
	/** Ends a reveal that was interrupted rather than landed, so no old name stays on the stage. */
	function cancelReveal() {
		stopTimers();
		flickering = undefined;
		dealing = false;
		dealt = Number.POSITIVE_INFINITY;
	}
	const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

	/** The draw comes to rest: shown in full, the ripple, and the one thing a screen reader hears. */
	function land(said: string) {
		stopTimers();
		flickering = undefined;
		dealing = false;
		dealt = Number.POSITIVE_INFINITY;
		landing++;
		// Emptied, then said a moment later, so the same result twice in a row is still heard. A new
		// draw before then cancels it, so an older result never speaks over a newer one.
		announcement = '';
		later(80, () => (announcement = PICK.stage.announce(said)));
		try {
			if (!still()) navigator.vibrate?.(24);
		} catch {
			// No vibration here: nothing's missed.
		}
	}

	/** What will be said once the draw lands, so skipping ahead can say it too. */
	let toSay = '';

	/** Frames shown one after another, slowing down, before landing on the last. */
	function flick(frames: string[], said: string) {
		announcement = '';
		toSay = said;
		if (still() || frames.length < 2) return land(said);
		flickerSize = Math.max(...frames.map(nameSize)) as 1 | 2 | 3 | 4 | 5;
		flickering = frames[0];
		let at = 0;
		slowingDown(frames.length, 1500).forEach((wait, index) => {
			at += wait;
			const next = frames[index + 1];
			later(at, () => (index === frames.length - 2 ? land(said) : (flickering = next)));
		});
	}

	/** Lines or names dealt one at a time, quicker the more there are. */
	function deal(count: number, said: string) {
		announcement = '';
		toSay = said;
		if (still() || count < 2) return land(said);
		dealing = true;
		dealt = 0;
		const wait = Math.min(220, Math.max(50, 1500 / count));
		for (let shown = 1; shown <= count; shown++) later(shown * wait, () => (dealt = shown));
		later(count * wait + 200, () => land(said));
	}

	function pickNames() {
		if (list.entries.length === 0) {
			document.getElementById('names')?.focus();
			return;
		}
		if (way === 'order') {
			const names = order(list.entries);
			result = { kind: 'order', names };
			return deal(names.length, names.join(', '));
		}
		if (way === 'groups') {
			const groups = makeGroups(
				list.entries.map((entry) => entry.name),
				groupBy,
				groupCount
			);
			result = { kind: 'groups', groups };
			const said = groups
				.map((group, index) => `${PICK.stage.group(index + 1)}: ${group.join(', ')}`)
				.join('. ');
			return deal(groups.flat().length, said);
		}
		if (pool.length === 0) return;
		const from = pool.map((entry) => entry.name);
		const names = draw(pool, way === 'one' ? 1 : several);
		const next = withRound(list, names);
		change({ rounds: next.rounds });
		result = {
			kind: 'names',
			names,
			from: list.name,
			round: list.leaveOut ? next.rounds.length : undefined,
			left: list.leaveOut ? stillIn(next).length : undefined
		};
		if (names.length === 1) flick(flicker(from, names[0], 18), names[0]);
		else deal(names.length, names.join(', '));
	}

	// Numbers, dice and a coin: quiet kinds, under everything until one is picked.
	let from = $state('1');
	let to = $state('100');
	let howMany = $state('1');
	let repeats = $state(false);
	let numbersProblem: NumbersProblem | undefined = $state();
	let dice = $state(2);
	let sides = $state<Sides>(6);

	const whole = (typed: string) => (/^\s*-?\d+\s*$/.test(typed) ? Number(typed) : Number.NaN);

	function pickNumbers() {
		const drawn = drawNumbers(whole(from), whole(to), whole(howMany), repeats);
		if ('problem' in drawn) {
			numbersProblem = drawn.problem;
			return;
		}
		numbersProblem = undefined;
		result = { kind: 'numbers', numbers: drawn.numbers };
		const said = drawn.numbers.join(', ');
		if (drawn.numbers.length > 1) return deal(drawn.numbers.length, said);
		const low = Math.min(whole(from), whole(to));
		const span = Math.abs(whole(to) - whole(from)) + 1;
		const frames = Array.from({ length: 17 }, () => String(low + randomBelow(span)));
		flick(span > 1 ? [...frames, said] : [said], said);
	}

	function rollTheDice() {
		const rolled = rollDice(dice, sides);
		result = { kind: 'dice', ...rolled, sides };
		const said = PICK.dice.rolled(rolled.rolls, rolled.total);
		const frames = Array.from({ length: 11 }, () =>
			Array.from({ length: rolled.rolls.length }, () => 1 + randomBelow(sides)).join(' ')
		);
		flick([...frames, rolled.rolls.join(' ')], said);
	}

	function flip() {
		const side = flipCoin();
		result = { kind: 'coin', side };
		const frames = Array.from(
			{ length: 13 },
			(_, index) => PICK.coin[(index % 2 === 0) === (side === 'heads') ? 'tails' : 'heads']
		);
		flick([...frames, PICK.coin[side]], PICK.coin[side]);
	}

	function go() {
		cancelReveal();
		undoable = undefined;
		if (kind === 'names') pickNames();
		else if (kind === 'numbers') pickNumbers();
		else if (kind === 'dice') rollTheDice();
		else flip();
	}

	const goLabel = $derived(
		kind === 'numbers'
			? PICK.numbers.draw
			: kind === 'dice'
				? PICK.dice.roll
				: kind === 'coin'
					? PICK.coin.flip
					: way === 'several'
						? PICK.pick.several(several)
						: way === 'order'
							? PICK.pick.order
							: way === 'groups'
								? PICK.pick.groups
								: result?.kind === 'names'
									? PICK.pick.again
									: PICK.pick.one
	);
	const cantGo = $derived(kind === 'names' && (list.entries.length === 0 || allPicked));

	// Picking a kind on the shelf puts its fields where the names were, and focus into them.
	async function pickKind(next: Kind) {
		cancelReveal();
		kind = next;
		result = undefined;
		announcement = '';
		await tick();
		const target = document.getElementById(`${next}-first`) ?? document.getElementById('go');
		target?.focus();
		target?.scrollIntoView({ block: 'center' });
	}
	const shelf = $derived(KINDS.filter((other) => other !== kind));

	// The lists on this device.
	let listsShown = $state(false);
	let undoable: { said: string; before: Kept } | undefined = $state();
	const snapshot = () => $state.snapshot(kept);
	function undo() {
		if (!undoable) return;
		cancelReveal();
		kept = undoable.before;
		undoable = undefined;
		result = undefined;
		typed = list.entries.map((entry) => entry.name).join('\n');
		save();
	}
	function openList(id: string) {
		cancelReveal();
		kept.current = id;
		result = undefined;
		editing = false;
		chancesShown = false;
		typed = list.entries.map((entry) => entry.name).join('\n');
		save();
	}
	async function newList() {
		const made = emptyList();
		kept.lists = [...kept.lists.filter((each) => each.entries.length > 0 || each.name), made];
		openList(made.id);
		typed = '';
		await tick();
		document.getElementById('names')?.focus();
	}
	function forgetList() {
		const before = snapshot();
		const said = PICK.lists.forgotten(listName);
		const rest = kept.lists.filter((each) => each.id !== list.id);
		const next = rest[0] ?? emptyList();
		kept.lists = rest.length ? rest : [next];
		openList(next.id);
		undoable = { said, before };
	}
	function forgetLists() {
		const before = snapshot();
		forgetAll();
		const fresh = emptyList();
		kept = { lists: [fresh], current: fresh.id };
		openList(fresh.id);
		undoable = { said: PICK.lists.forgottenAll, before };
	}
	function startOver() {
		const before = snapshot();
		change({ rounds: [] });
		result = undefined;
		undoable = { said: PICK.startedOver, before };
	}
	function putBack() {
		const last = list.rounds.at(-1);
		if (!last) return;
		change(withoutLastRound(list));
		result = undefined;
	}
	let historyShown = $state(false);

	// Sharing a list: its names and chances after the #, which never reaches a server.
	let shareSaid: 'copied' | 'failed' | undefined = $state();
	let shareLink = $state('');
	async function share() {
		shareLink = `${location.origin}${PICK.path}#${listFragment($state.snapshot(list))}`;
		try {
			await navigator.clipboard.writeText(shareLink);
			shareSaid = 'copied';
		} catch {
			shareSaid = 'failed';
		}
	}
	let openedFromLink = $state('');

	// Full screen, for a room or a projector: the stage over everything, and the one button.
	let presenting = $state(false);
	// Everything outside the stage, made inert while it covers the page, so Tab can't reach controls
	// hidden under it; given back as it was when full screen ends.
	let madeInert: Element[] = [];
	function isolateStage() {
		let node = document.getElementById('stage');
		while (node && node !== document.body) {
			const parent: HTMLElement | null = node.parentElement;
			for (const sibling of parent?.children ?? []) {
				if (sibling === node || sibling.hasAttribute('inert')) continue;
				sibling.setAttribute('inert', '');
				madeInert.push(sibling);
			}
			node = parent;
		}
	}
	function releaseStage() {
		for (const element of madeInert) element.removeAttribute('inert');
		madeInert = [];
	}
	async function present() {
		presenting = true;
		isolateStage();
		try {
			await document.documentElement.requestFullscreen?.();
		} catch {
			// Not allowed here (an iPhone): the stage still covers the page.
		}
		await tick();
		document.getElementById('go-full')?.focus();
	}
	function leave() {
		presenting = false;
		releaseStage();
		if (document.fullscreenElement) void document.exitFullscreen?.();
		void tick().then(() => document.getElementById('full-screen')?.focus());
	}

	onMount(() => {
		const found = loadKept();
		if (found) kept = found;
		loaded = true;

		// A list handed over in a link, after the #: opened, kept with the others, and taken out of
		// the address so a reload doesn't add it again.
		const shared = listFromFragment(location.hash);
		if (shared) {
			const same = kept.lists.find(
				(each) =>
					each.name === shared.name &&
					JSON.stringify(each.entries) === JSON.stringify(shared.entries)
			);
			const opened = same ?? { ...emptyList(), ...shared };
			if (!same) kept.lists = [...kept.lists.filter((each) => each.entries.length), opened];
			kept.current = opened.id;
			openedFromLink = PICK.share.opened(nameOf(opened));
			history.replaceState(history.state, '', location.pathname + location.search);
			save();
		}
		typed = list.entries.map((entry) => entry.name).join('\n');

		const leftFullScreen = () => {
			if (!document.fullscreenElement && presenting) {
				presenting = false;
				releaseStage();
			}
		};
		document.addEventListener('fullscreenchange', leftFullScreen);
		return () => {
			stopTimers();
			releaseStage();
			document.removeEventListener('fullscreenchange', leftFullScreen);
		};
	});

	// A name set as large as it fits: by its longest word, larger again in full screen.
	const sizes = {
		1: 'text-8xl lg:text-9xl',
		2: 'text-7xl lg:text-8xl',
		3: 'text-[3.25rem] sm:text-6xl lg:text-7xl',
		4: 'text-4xl sm:text-5xl lg:text-6xl',
		5: 'text-3xl sm:text-4xl lg:text-5xl'
	};
	const fullSizes = {
		1: 'text-[min(26vw,16rem)]',
		2: 'text-[min(20vw,13rem)]',
		3: 'text-[min(14vw,10rem)]',
		4: 'text-[min(10vw,7.5rem)]',
		5: 'text-[min(7vw,5rem)]'
	};
	const sized = (size: 1 | 2 | 3 | 4 | 5) => (presenting ? fullSizes[size] : sizes[size]);

	/** The dots on a die's face, for six sides or fewer, on a 3-by-3 grid. */
	const PIPS: Record<number, [number, number][]> = {
		1: [[1, 1]],
		2: [
			[0, 0],
			[2, 2]
		],
		3: [
			[0, 0],
			[1, 1],
			[2, 2]
		],
		4: [
			[0, 0],
			[2, 0],
			[0, 2],
			[2, 2]
		],
		5: [
			[0, 0],
			[2, 0],
			[1, 1],
			[0, 2],
			[2, 2]
		],
		6: [
			[0, 0],
			[2, 0],
			[0, 1],
			[2, 1],
			[0, 2],
			[2, 2]
		]
	};

	const pill =
		'flex min-h-9 items-center rounded-full px-3.5 max-[25rem]:px-2.5 text-sm transition-colors peer-checked:bg-text peer-checked:font-semibold peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus) hover:text-text motion-reduce:transition-none pointer-coarse:min-h-11';
	const round =
		'flex size-9 shrink-0 items-center justify-center rounded-full border border-control-border transition-colors hover:bg-elevated disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-surface pointer-coarse:size-11';
	const textButton =
		'-my-2 min-h-9 text-sm font-medium text-muted underline underline-offset-4 hover:text-text pointer-coarse:min-h-11';
</script>

<svelte:window
	onkeydown={(event) => {
		if (presenting && event.key === 'Escape') leave();
	}}
/>

<Seo
	title="{PICK.name}{TITLE_SUFFIX}"
	description={PICK.description}
	path={PICK.path}
	structuredData={{
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: PICK.name,
		description: PICK.description,
		url: `${SITE_URL}${PICK.path}`,
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Any',
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		publisher: { '@type': 'Organization', name: 'Itrium', url: 'https://itrium.id' }
	}}
/>

{#snippet stepper(
	id: string,
	value: number,
	set: (next: number) => void,
	low: number,
	high: number,
	fewer: string,
	more: string
)}
	<div class="flex items-center gap-2">
		<button
			type="button"
			class={round}
			disabled={value <= low}
			aria-label={fewer}
			onclick={() => set(value - 1)}
		>
			<svg viewBox="0 0 16 16" class="size-3.5" aria-hidden="true">
				<path d="M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
			</svg>
		</button>
		<output {id} class="min-w-8 text-center text-lg font-bold tabular-nums">{value}</output>
		<button
			type="button"
			class={round}
			disabled={value >= high}
			aria-label={more}
			onclick={() => set(value + 1)}
		>
			<svg viewBox="0 0 16 16" class="size-3.5" aria-hidden="true">
				<path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
			</svg>
		</button>
	</div>
{/snippet}

<ToolTitle
	tool="pick"
	title={PICK.name}
	introduction={PICK.introduction}
	width="max-w-xl lg:max-w-6xl"
/>

<!-- The stage first, where what's drawn lands, then what to draw from and how. From 1024px they sit
     side by side, the stage in the wider column. No card: hairlines, as in the other tools. -->
<div
	class="mx-auto max-w-xl px-5 pt-4 pb-20 sm:px-8 lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start"
>
	<section
		id="stage"
		aria-labelledby="stage-heading"
		class={presenting
			? 'fixed inset-0 z-50 flex flex-col bg-bg px-5 pt-5 pb-6 sm:px-8'
			: '-mx-5 border-y border-border sm:-mx-8 lg:sticky lg:top-6 lg:mx-0 lg:border-y-0 lg:border-r lg:pr-16'}
	>
		<h2 id="stage-heading" class="sr-only">{PICK.stage.label}</h2>
		<!-- The one thing a screen reader hears from a draw: what landed, once it has. Inside the
		     stage, so it's still heard in full screen. -->
		<p class="sr-only" aria-live="polite">{announcement}</p>
		<div
			class="relative flex flex-col items-center justify-center overflow-hidden px-5 py-10 text-center {presenting
				? 'flex-1'
				: 'min-h-64 lg:min-h-[30rem]'}"
		>
			{#key landing}
				{#if landing > 0 && !flickering && !dealing}
					<svg
						viewBox="0 0 100 100"
						fill="none"
						aria-hidden="true"
						class="pick-ripple pointer-events-none absolute top-1/2 left-1/2 size-[36rem] -translate-1/2"
					>
						<circle cx="50" cy="50" r="18" stroke-width="2" vector-effect="non-scaling-stroke" />
						<circle cx="50" cy="50" r="32" stroke-width="2" vector-effect="non-scaling-stroke" />
						<circle cx="50" cy="50" r="48" stroke-width="2" vector-effect="non-scaling-stroke" />
					</svg>
				{/if}
			{/key}

			{#if flickering}
				<p
					aria-hidden="true"
					class="relative leading-[0.95] font-extrabold tracking-[-0.04em] break-words text-muted {sized(
						flickerSize
					)}"
				>
					{flickering}
				</p>
			{:else if result?.kind === 'names' && kind === 'names'}
				{#if result.names.length === 1}
					{#key landing}
						<p
							class="pick-land relative max-w-full leading-[0.95] font-extrabold tracking-[-0.04em] break-words {sized(
								nameSize(result.names[0])
							)}"
						>
							{result.names[0]}
						</p>
					{/key}
				{:else}
					<ol
						class="relative space-y-1 font-extrabold tracking-[-0.03em] {presenting
							? 'text-[min(7vw,4.5rem)]'
							: 'text-3xl lg:text-4xl'}"
					>
						{#each result.names.slice(0, dealt) as name (name)}
							<li class="pick-in break-words">{name}</li>
						{/each}
					</ol>
				{/if}
				{#if !dealing}
					<p class="relative mt-5 text-sm text-muted">
						{#if result.round !== undefined && result.left !== undefined}
							{PICK.stage.round(result.round, result.from)}
							{PICK.stage.stillToGo(result.left)}
						{:else if result.from}
							{PICK.stage.fromList(result.from)}
						{/if}
					</p>
				{/if}
			{:else if result?.kind === 'order' && kind === 'names'}
				<ol
					class="relative w-full max-w-md text-left font-bold tracking-[-0.02em] {result.names
						.length > 8
						? 'text-lg sm:columns-2'
						: presenting
							? 'text-[min(6vw,3.5rem)]'
							: 'text-2xl lg:text-3xl'}"
				>
					{#each result.names.slice(0, dealt) as name, index (name)}
						<li class="pick-in flex break-inside-avoid gap-3 py-0.5">
							<span class="w-[2ch] shrink-0 text-right text-muted tabular-nums">{index + 1}</span>
							<span class="min-w-0 break-words">{name}</span>
						</li>
					{/each}
				</ol>
			{:else if result?.kind === 'groups' && kind === 'names'}
				{@const count = result.groups.length}
				<div
					class="relative grid w-full gap-x-6 gap-y-6 text-left {count === 1
						? 'max-w-xs grid-cols-1'
						: count === 2 || count === 4
							? 'max-w-md grid-cols-2'
							: 'max-w-2xl grid-cols-2 sm:grid-cols-3'}"
				>
					{#each result.groups as group, at (at)}
						<div>
							<h3 class="text-sm font-extrabold">{PICK.stage.group(at + 1)}</h3>
							<ul class="mt-1.5 space-y-0.5 font-semibold {presenting ? 'text-2xl' : ''}">
								{#each group as name, row (name)}
									{#if row * count + at < dealt}
										<li class="pick-in break-words">{name}</li>
									{/if}
								{/each}
							</ul>
						</div>
					{/each}
				</div>
			{:else if result?.kind === 'numbers'}
				{#if result.numbers.length === 1}
					{#key landing}
						<p
							class="pick-land relative leading-none font-extrabold tracking-[-0.04em] tabular-nums {sized(
								nameSize(String(result.numbers[0]))
							)}"
						>
							{result.numbers[0].toLocaleString('en-US')}
						</p>
					{/key}
				{:else}
					<ul
						class="relative flex max-w-lg flex-wrap justify-center gap-x-5 gap-y-1 font-extrabold tabular-nums {result
							.numbers.length > 12
							? 'text-xl'
							: 'text-4xl'}"
					>
						{#each result.numbers.slice(0, dealt) as number, index (index)}
							<li class="pick-in">{number.toLocaleString('en-US')}</li>
						{/each}
					</ul>
				{/if}
			{:else if result?.kind === 'dice'}
				{#key landing}
					<div class="pick-land relative flex max-w-md flex-wrap justify-center gap-3">
						{#each result.rolls as roll, index (index)}
							{#if result.sides === 6}
								<svg
									viewBox="0 0 30 30"
									aria-hidden="true"
									class="{presenting ? 'size-[min(18vw,10rem)]' : 'size-16 lg:size-20'} text-text"
								>
									<rect
										x="1"
										y="1"
										width="28"
										height="28"
										rx="6"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
									/>
									{#each PIPS[roll] as [x, y] (`${x}${y}`)}
										<circle cx={8 + x * 7} cy={8 + y * 7} r="2.6" fill="currentColor" />
									{/each}
								</svg>
							{:else}
								<span
									aria-hidden="true"
									class="flex items-center justify-center rounded-xl border-2 border-current font-extrabold tabular-nums {presenting
										? 'size-[min(18vw,10rem)] text-[min(8vw,4.5rem)]'
										: 'size-16 text-2xl lg:size-20 lg:text-3xl'}"
								>
									{roll}
								</span>
							{/if}
						{/each}
					</div>
				{/key}
				<p class="relative mt-5 text-lg font-semibold">
					<span class="sr-only">{PICK.dice.rolled(result.rolls, result.total)}</span>
					<span aria-hidden="true">
						{result.rolls.length > 1 ? PICK.dice.total(result.total) : ''}
					</span>
				</p>
			{:else if result?.kind === 'coin'}
				{#key landing}
					<p
						class="pick-land relative leading-none font-extrabold tracking-[-0.04em] {sized(
							nameSize(PICK.coin[result.side])
						)}"
					>
						{PICK.coin[result.side]}
					</p>
				{/key}
			{:else if kind === 'names' && allPicked}
				<p class="relative max-w-xs text-2xl font-bold tracking-[-0.02em] text-muted">
					{PICK.everyonePicked}
				</p>
			{:else}
				<p class="relative max-w-xs text-3xl font-extrabold tracking-[-0.03em] text-muted">
					{kind !== 'names'
						? PICK.stage.readyElse
						: list.entries.length
							? PICK.stage.ready
							: PICK.stage.noNames}
				</p>
			{/if}

			{#if dealing}
				<button type="button" onclick={() => land(toSay)} class="{textButton} relative mt-6">
					{PICK.stage.skip}
				</button>
			{/if}
		</div>

		{#if presenting}
			<div class="mx-auto flex w-full max-w-md gap-3">
				<button
					type="button"
					id="go-full"
					onclick={go}
					aria-disabled={cantGo}
					class="{primaryButton} grow py-4! text-lg aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
				>
					{goLabel}
				</button>
				<button type="button" onclick={leave} class="{secondaryButtonOnPage} py-4! text-lg">
					{PICK.leaveFullScreen}
				</button>
			</div>
		{/if}
	</section>

	<div class="space-y-5 pt-6 lg:pt-0 lg:pl-16">
		{#if kind !== 'names'}
			<h2 class="text-2xl font-extrabold tracking-[-0.03em]">{PICK.kinds[kind]}</h2>
		{/if}

		{#if kind === 'names'}
			{#if openedFromLink}
				<p class="text-sm font-medium" role="status">{openedFromLink}</p>
			{/if}

			{#if list.entries.length > 0 || kept.lists.length > 1}
				<div class="flex items-baseline justify-between gap-4">
					<p class="min-w-0 text-base">
						<span class="font-bold">{PICK.names.count(list.entries.length)}</span>
						<span class="text-muted">{PICK.names.inList}</span>
						<button
							type="button"
							aria-expanded={listsShown}
							aria-controls="lists"
							onclick={() => (listsShown = !listsShown)}
							class="text-left font-medium [overflow-wrap:anywhere] underline underline-offset-4 hover:decoration-2"
						>
							{listName}
						</button>
					</p>
					{#if !showEditor}
						<button
							type="button"
							id="edit-names"
							onclick={() => void edit()}
							class={smallButtonOnPage}
						>
							{PICK.names.edit}
						</button>
					{:else if list.entries.length > 0}
						<button type="button" onclick={() => void done()} class={smallButtonOnPage}>
							{PICK.names.done}
						</button>
					{/if}
				</div>
			{/if}

			{#if listsShown}
				<section id="lists" aria-labelledby="lists-heading" class="border-y border-border py-5">
					<h2 id="lists-heading" class="text-lg font-extrabold tracking-[-0.02em]">
						{PICK.lists.heading}
					</h2>
					<div class="mt-3">
						<label for="list-name" class={label}>{PICK.lists.nameLabel}</label>
						<input
							id="list-name"
							value={list.name}
							oninput={(event) => change({ name: event.currentTarget.value.slice(0, 80) })}
							placeholder={PICK.lists.namePlaceholder}
							autocomplete="off"
							class={field}
						/>
					</div>
					<ul class="mt-4 border-t border-border">
						{#each kept.lists as each (each.id)}
							<li class="border-b border-border">
								<button
									type="button"
									onclick={() => openList(each.id)}
									aria-current={each.id === list.id ? 'true' : undefined}
									class="group flex min-h-12 w-full items-center justify-between gap-4 py-2 text-left"
								>
									<span
										class="min-w-0 [overflow-wrap:anywhere] {each.id === list.id
											? 'font-bold'
											: 'font-semibold underline underline-offset-4 group-hover:decoration-2'}"
									>
										{nameOf(each)}
									</span>
									<span class="shrink-0 text-right text-sm text-muted">
										{#if each.id === list.id}{PICK.lists.current}
										{:else if each.leaveOut && each.rounds.length}{PICK.lists.left(
												stillIn(each).length,
												each.entries.length
											)}
										{:else}{PICK.lists.names(each.entries.length)}{/if}
									</span>
								</button>
							</li>
						{/each}
					</ul>
					<div class="mt-4 flex flex-wrap gap-2">
						<button type="button" onclick={() => void newList()} class={smallButtonOnPage}>
							{PICK.lists.new}
						</button>
						{#if list.entries.length > 0}
							<button type="button" onclick={forgetList} class={smallButtonOnPage}>
								{PICK.lists.forget}
							</button>
						{/if}
					</div>
					{#if list.entries.length > 0}
						<button type="button" onclick={() => void share()} class="{actionLine} mt-4 min-h-11">
							{PICK.share.action}
						</button>
						<div role="status" class="text-sm">
							{#if shareSaid === 'copied'}<p>{PICK.share.copied}</p>
							{:else if shareSaid === 'failed'}
								<p>{PICK.share.failed}</p>
								<input
									readonly
									value={shareLink}
									aria-label={PICK.share.action}
									onfocus={(event) => event.currentTarget.select()}
									class="{field} mt-2"
								/>
							{/if}
						</div>
					{/if}
				</section>
			{/if}

			<!-- Said when a list or all of them were forgotten, or the rounds started over: one tap took
			     it, one tap brings it back. -->
			<p class="flex flex-wrap items-center gap-x-3 text-sm empty:hidden" role="status">
				{#if undoable}<span>{undoable.said}</span>
					<button type="button" onclick={undo} class="{textButton} text-text!">
						{PICK.lists.undo}
					</button>{/if}
			</p>

			{#if showEditor}
				<div>
					<label for="names" class={label}>{PICK.names.label}</label>
					<textarea
						id="names"
						value={typed}
						oninput={(event) => {
							typed = event.currentTarget.value;
							typedNames();
						}}
						rows="6"
						autocomplete="off"
						spellcheck="false"
						placeholder={PICK.names.placeholder}
						aria-describedby="names-note"
						class="{field} resize-y leading-relaxed"></textarea>
					<p id="names-note" class="mt-1.5 min-h-10 text-sm text-muted" role="status">
						{#if read.names.length}<span class="font-medium text-text">
								{PICK.names.count(read.names.length)}.
							</span>{/if}
						{read.repeated ? PICK.names.repeated(read.repeated) : PICK.names.hint}
					</p>
				</div>

				{#if list.entries.length > 0}
					{#if chancesShown || extraChances}
						<div data-chances>
							<div class="flex items-center justify-between gap-3">
								<p class="text-sm font-medium">{PICK.chances.hint}</p>
								<button type="button" onclick={() => void removeChances()} class={textButton}>
									{PICK.chances.remove}
								</button>
							</div>
							<ul class="mt-2 border-t border-border">
								{#each list.entries as entry (entry.name)}
									<li
										class="flex min-h-12 items-center justify-between gap-4 border-b border-border py-1.5"
									>
										<span class="min-w-0 [overflow-wrap:anywhere]">{entry.name}</span>
										{@render stepper(
											`chances-${entry.name}`,
											entry.chances,
											(next) => setChances(entry.name, next),
											1,
											MOST_CHANCES,
											PICK.chances.less(entry.name),
											PICK.chances.more(entry.name)
										)}
									</li>
								{/each}
							</ul>
						</div>
					{:else}
						<button
							type="button"
							id="add-chances"
							onclick={() => void showChances()}
							class={smallButtonOnPage}
						>
							{PICK.chances.add}
						</button>
					{/if}
				{/if}
			{/if}

			<fieldset>
				<legend class="sr-only">{PICK.ways.legend}</legend>
				<div class="flex gap-1 rounded-full border border-control-border p-1">
					{#each WAYS as each (each)}
						<label class="relative grow cursor-pointer">
							<input type="radio" bind:group={way} value={each} class="peer sr-only" />
							<span class="{pill} justify-center">{PICK.ways[each]}</span>
						</label>
					{/each}
				</div>
			</fieldset>

			{#if way === 'several'}
				<div class="flex items-center justify-between gap-4">
					<label for="several" class="text-sm font-medium">{PICK.howMany}</label>
					{@render stepper(
						'several',
						several,
						(next) => (several = next),
						2,
						Math.max(2, pool.length),
						PICK.groups.fewer,
						PICK.groups.more
					)}
				</div>
			{:else if way === 'groups'}
				<fieldset>
					<legend class={label}>{PICK.groups.legend}</legend>
					<div class="flex flex-wrap items-center justify-between gap-3">
						<div class="inline-flex gap-1 rounded-full border border-control-border p-1">
							{#each ['groups', 'size'] as const as each (each)}
								<label class="relative cursor-pointer">
									<input type="radio" bind:group={groupBy} value={each} class="peer sr-only" />
									<span class={pill}>{PICK.groups[each === 'groups' ? 'count' : 'size']}</span>
								</label>
							{/each}
						</div>
						{@render stepper(
							'group-count',
							groupCount,
							(next) => (groupCount = next),
							groupBy === 'groups' ? 2 : 1,
							Math.max(2, list.entries.length),
							PICK.groups.fewer,
							PICK.groups.more
						)}
					</div>
				</fieldset>
			{/if}

			{#if way === 'one' || way === 'several'}
				<div>
					<label class={checkRow}>
						<input
							type="checkbox"
							checked={list.leaveOut}
							onchange={(event) => change({ leaveOut: event.currentTarget.checked })}
							class={checkbox}
						/>
						{PICK.leaveOut}
					</label>
					{#if list.leaveOut && pickedCount > 0}
						<p class="flex flex-wrap items-center gap-x-3 text-sm text-muted">
							{PICK.picked(pickedCount)}
							<button type="button" onclick={startOver} class="{textButton} text-text!">
								{PICK.startOver}
							</button>
						</p>
					{/if}
				</div>
			{/if}
		{:else if kind === 'numbers'}
			<div class="grid grid-cols-2 gap-3">
				<div>
					<label for="numbers-first" class={label}>{PICK.numbers.from}</label>
					<input
						id="numbers-first"
						bind:value={from}
						inputmode="numeric"
						autocomplete="off"
						class="{field} tabular-nums"
					/>
				</div>
				<div>
					<label for="numbers-to" class={label}>{PICK.numbers.to}</label>
					<input
						id="numbers-to"
						bind:value={to}
						inputmode="numeric"
						autocomplete="off"
						class="{field} tabular-nums"
					/>
				</div>
			</div>
			<div class="max-w-40">
				<label for="numbers-count" class={label}>{PICK.numbers.count}</label>
				<input
					id="numbers-count"
					bind:value={howMany}
					inputmode="numeric"
					autocomplete="off"
					class="{field} tabular-nums"
				/>
			</div>
			<label class={checkRow}>
				<input type="checkbox" bind:checked={repeats} class={checkbox} />
				{PICK.numbers.repeats}
			</label>
			<p class="flex gap-2 text-sm font-medium empty:hidden" role="status">
				{#if numbersProblem}<Caution class="mt-0.5" />{PICK.numbers.problems[numbersProblem]}{/if}
			</p>
		{:else if kind === 'dice'}
			<div class="flex items-center justify-between gap-4">
				<label for="dice-count" class="text-sm font-medium">{PICK.dice.count}</label>
				{@render stepper(
					'dice-count',
					dice,
					(next) => (dice = next),
					1,
					MOST_DICE,
					PICK.groups.fewer,
					PICK.groups.more
				)}
			</div>
			<fieldset>
				<legend class={label}>{PICK.dice.sides}</legend>
				<div class="flex gap-1 rounded-full border border-control-border p-1">
					{#each DICE_SIDES as each (each)}
						<label class="relative grow cursor-pointer">
							<input type="radio" bind:group={sides} value={each} class="peer sr-only" />
							<span class="{pill} justify-center tabular-nums">{each}</span>
						</label>
					{/each}
				</div>
			</fieldset>
		{/if}

		<button
			type="button"
			id="go"
			onclick={go}
			aria-disabled={cantGo}
			class="{primaryButton} w-full py-4! text-base aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
		>
			{goLabel}
		</button>

		<div class="flex flex-wrap gap-3">
			<button
				type="button"
				id="full-screen"
				onclick={() => void present()}
				class="{secondaryButtonOnPage} grow"
			>
				{PICK.fullScreen}
			</button>
			{#if kind === 'names' && list.rounds.length > 0}
				<button
					type="button"
					aria-expanded={historyShown}
					aria-controls="history"
					onclick={() => (historyShown = !historyShown)}
					class="{secondaryButtonOnPage} grow"
				>
					{historyShown ? PICK.history.hide : PICK.history.show}
				</button>
			{/if}
		</div>

		{#if kind === 'names' && historyShown && list.rounds.length > 0}
			<section id="history" aria-label={PICK.history.show}>
				<ol class="border-t border-border">
					{#each list.rounds as names, index (index)}
						<li class="flex min-h-11 items-baseline gap-4 border-b border-border py-2">
							<span class="w-20 shrink-0 text-sm text-muted">{PICK.history.round(index + 1)}</span>
							<span class="min-w-0 font-semibold [overflow-wrap:anywhere]">{names.join(', ')}</span>
						</li>
					{/each}
				</ol>
				<button type="button" onclick={putBack} class="{textButton} mt-3">
					{PICK.putBack(list.rounds.at(-1)?.join(', ') ?? '')}
				</button>
			</section>
		{/if}

		{#if kind === 'names'}
			<p class="text-sm leading-relaxed text-muted">{PICK.fair}</p>
			<!-- What's kept, where, and how to forget it: always on the page, beside the lists. It's
			     the condition the storage was approved on (AGENTS.md). -->
			<div>
				<p class="text-sm leading-relaxed text-muted">{PICK.lists.kept}</p>
				<button type="button" onclick={forgetLists} class="{textButton} mt-2">
					{PICK.lists.forgetAll}
				</button>
			</div>
		{/if}

		<!-- The other kinds, quiet until one is picked: each row says what it draws. -->
		<section aria-labelledby="shelf-heading" class="pt-3">
			<h2 id="shelf-heading" class="text-lg font-extrabold tracking-[-0.02em]">
				{kind === 'names' ? PICK.shelf : PICK.shelfElse}
			</h2>
			<ul class="mt-2 border-t border-border">
				{#each shelf as other (other)}
					<li class="border-b border-border">
						<button
							type="button"
							onclick={() => void pickKind(other)}
							class="group flex min-h-12 w-full items-center justify-between gap-4 py-2 text-left"
						>
							<span class="font-semibold underline underline-offset-4 group-hover:decoration-2">
								{PICK.kinds[other]}
							</span>
							<span class="text-right text-sm text-muted">{PICK.kindsFor[other]}</span>
						</button>
					</li>
				{/each}
			</ul>
		</section>
	</div>
</div>
