<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Seo from '#lib/Seo.svelte';
	import ToolTitle from '#lib/ToolTitle.svelte';
	import { PASSWORD, SITE_URL, TITLE_SUFFIX } from '#lib/content.js';
	import {
		characterKind,
		DEFAULT_PASSPHRASE,
		DEFAULT_PASSWORD,
		FEWEST_DIGITS,
		FEWEST_WORDS,
		LONGEST,
		makePassphrase,
		makePassword,
		makePin,
		makeUuid,
		MOST_DIGITS,
		MOST_WORDS,
		passphraseBits,
		passwordBits,
		pinBits,
		SEPARATORS,
		SHORTEST,
		strength,
		UUID_BITS,
		wordsIn,
		type Separator
	} from '#lib/passwords.js';
	import { checkbox, checkRow, label, primaryButton, secondaryButtonOnPage } from '#lib/styles.js';

	type Kind = 'password' | 'passphrase' | 'pin' | 'uuid';
	type Language = 'english' | 'indonesian';
	const KINDS: Kind[] = ['password', 'passphrase', 'pin', 'uuid'];

	let kind = $state<Kind>('password');
	const password = $state({ ...DEFAULT_PASSWORD });
	const passphrase = $state({ ...DEFAULT_PASSPHRASE });
	let pinLength = $state(6);
	let language = $state<Language>('english');

	// The word lists are loaded only when a passphrase is first made, each once: they are the
	// site's own files, so they stay on the device and work offline like the rest.
	const lists: Partial<Record<Language, string[]>> = $state({});
	async function wordsFor(chosen: Language) {
		if (lists[chosen]) return lists[chosen];
		const module =
			chosen === 'english'
				? await import('#lib/words/english.js')
				: await import('#lib/words/indonesian.js');
		lists[chosen] = wordsIn(module.default);
		return lists[chosen];
	}

	// What's made is never made while the site is built, where every visitor would get the same
	// one: only here, once the page runs. It's made again whenever an option changes, or on
	// "Make another" (`fresh`), and kept nowhere but this variable.
	let made = $state('');
	let fresh = $state(0);
	let running = $state(false);
	let announcement = $state('');

	let wordsFailed = $state(false);
	// Each one asked for is numbered, so a word list that arrives late can't replace a newer one.
	let asking = 0;

	async function make() {
		const asked = kind;
		const number = ++asking;
		wordsFailed = false;
		let next: string;
		if (asked === 'password') next = makePassword(password);
		else if (asked === 'pin') next = makePin(pinLength);
		else if (asked === 'uuid') next = makeUuid();
		else {
			// Nothing to copy while the words load: what's on screen would be the old kind.
			if (!lists[language]) {
				made = '';
				copied = undefined;
			}
			let words: string[];
			try {
				words = await wordsFor(language);
			} catch {
				if (number === asking) {
					wordsFailed = true;
					announcement = PASSWORD.wordsFailed;
				}
				return;
			}
			if (number !== asking) return;
			next = makePassphrase(words, passphrase);
		}
		made = next;
		copied = undefined;
		// A screen reader hears that there's a new one, never what it is.
		announcement = '';
		setTimeout(() => (announcement = PASSWORD.made[asked]), 80);
	}

	$effect(() => {
		// Read everything a new one depends on, so a change to any makes another.
		void [
			running,
			fresh,
			kind,
			language,
			pinLength,
			password.length,
			password.upper,
			password.digits,
			password.symbols,
			password.plain,
			passphrase.words,
			passphrase.separator,
			passphrase.capitals,
			passphrase.number
		];
		if (running) void make();
	});
	onMount(() => {
		running = true;
	});

	const bits = $derived.by(() => {
		if (kind === 'password') return passwordBits(password);
		if (kind === 'pin') return pinBits(pinLength);
		if (kind === 'uuid') return UUID_BITS;
		return passphraseBits(lists[language]?.length ?? 7776, passphrase);
	});
	const strengthLine = $derived(PASSWORD.bits(PASSWORD.strength[strength(bits)], Math.round(bits)));
	/** Characters shown one to a cell: a password or a PIN. */
	const inCells = $derived(kind === 'password' || kind === 'pin');
	/** Before the page runs, empty cells as many as there'll be, so nothing moves when it arrives. */
	const cellCount = $derived(kind === 'pin' ? pinLength : password.length);

	let copied: 'yes' | 'failed' | undefined = $state();
	async function copy() {
		const copying = made;
		if (!copying) return;
		try {
			await navigator.clipboard.writeText(copying);
			// Said only if it's still what's on screen.
			if (made === copying) copied = 'yes';
		} catch {
			if (made === copying) copied = 'failed';
		}
	}

	// Picking a kind on the shelf puts its options where the password's were, and focus on Copy.
	async function pickKind(next: Kind) {
		kind = next;
		await tick();
		document.getElementById('copy')?.focus();
		document.getElementById('made')?.scrollIntoView({ block: 'center' });
	}
	const shelf = $derived(KINDS.filter((other) => other !== kind));

	/** A character's cell: numbers underlined, symbols shaded, so they differ by more than shape. */
	const cellLook = {
		letter: '',
		digit: 'border-b-[3px] border-b-text',
		symbol: 'bg-elevated dark:bg-surface'
	};
	const cell =
		'flex h-[2.6rem] w-[1.9rem] items-center justify-center border border-border text-[1.35rem] font-bold sm:h-12 sm:w-9 sm:text-2xl lg:h-14 lg:w-10 lg:text-[1.75rem]';
	const pill =
		'flex min-h-9 items-center justify-center rounded-full px-3.5 max-[25rem]:px-2.5 text-sm transition-colors peer-checked:bg-text peer-checked:font-semibold peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--focus) hover:text-text motion-reduce:transition-none pointer-coarse:min-h-11';
	const round =
		'flex size-9 shrink-0 items-center justify-center rounded-full border border-control-border transition-colors hover:bg-elevated disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-surface pointer-coarse:size-11';
	const range = 'w-full accent-text';
</script>

<Seo
	title="{PASSWORD.name}{TITLE_SUFFIX}"
	description={PASSWORD.description}
	path={PASSWORD.path}
	structuredData={{
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: PASSWORD.name,
		description: PASSWORD.description,
		url: `${SITE_URL}${PASSWORD.path}`,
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
	high: number
)}
	<div class="flex items-center gap-2">
		<button
			type="button"
			class={round}
			disabled={value <= low}
			aria-label={PASSWORD.fewer}
			aria-controls={id}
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
			aria-label={PASSWORD.more}
			aria-controls={id}
			onclick={() => set(value + 1)}
		>
			<svg viewBox="0 0 16 16" class="size-3.5" aria-hidden="true">
				<path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
			</svg>
		</button>
	</div>
{/snippet}

<ToolTitle
	tool="password"
	title={PASSWORD.name}
	introduction={PASSWORD.introduction}
	width="max-w-xl lg:max-w-6xl"
/>

<!-- What's made first, spelled out a character to a cell, then Copy, then how it's made, then the
     other kinds. From 1024px what's made and its options sit side by side. No card. -->
<div
	class="mx-auto max-w-xl px-5 pt-4 pb-20 sm:px-8 lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start"
>
	<section aria-labelledby="made-heading" class="lg:pr-16">
		<h2 id="made-heading" class="sr-only">{PASSWORD.yours[kind]}</h2>
		<p class="sr-only" aria-live="polite">{announcement}</p>

		<div id="made" class="mt-2">
			{#if inCells}
				<!-- The cells are for the eye; a screen reader gets the whole thing as one, on request. -->
				<p class="sr-only">{made}</p>
				<p aria-hidden="true" class="flex flex-wrap gap-1 select-all">
					{#if made}
						{#each [...made] as character, index (index)}
							<span class="{cell} {cellLook[characterKind(character)]}">{character}</span>
						{/each}
					{:else}
						{#each [...Array(cellCount).keys()] as index (index)}
							<span class={cell}></span>
						{/each}
					{/if}
				</p>
				{#if kind === 'password'}
					<p class="mt-2 flex flex-wrap gap-x-4 text-sm text-muted" aria-hidden="true">
						{#if password.digits}<span>{PASSWORD.key.digit}</span>{/if}
						{#if password.symbols}<span>{PASSWORD.key.symbol}</span>{/if}
					</p>
				{/if}
			{:else}
				<p
					class="min-h-[2.4em] text-2xl leading-snug font-bold [overflow-wrap:anywhere] sm:text-3xl {kind ===
					'uuid'
						? 'tabular-nums'
						: ''}"
				>
					{#if made}{made}{:else if kind === 'passphrase'}<span
							class="text-lg font-medium text-muted"
						>
							{wordsFailed ? PASSWORD.wordsFailed : PASSWORD.loadingWords}
						</span>{/if}
				</p>
			{/if}
		</div>

		<p class="mt-4 font-semibold">{strengthLine}</p>
		{#if kind === 'pin'}
			<p class="mt-1 text-sm text-muted">{PASSWORD.pinNote}</p>
		{:else if kind === 'uuid'}
			<p class="mt-1 text-sm text-muted">{PASSWORD.uuidNote}</p>
		{/if}

		<div class="mt-5 flex flex-wrap gap-3">
			<button
				type="button"
				id="copy"
				onclick={() => void copy()}
				aria-disabled={!made}
				class="{primaryButton} grow py-3.5 text-base aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
			>
				{PASSWORD.copy}
			</button>
			<button
				type="button"
				onclick={() => fresh++}
				class="{secondaryButtonOnPage} grow py-3.5 text-base"
			>
				{PASSWORD.another}
			</button>
		</div>
		<p class="mt-3 min-h-5 text-sm" role="status">
			{#if copied === 'yes'}{PASSWORD.copied}{:else if copied === 'failed'}{PASSWORD.copyFailed}{/if}
		</p>
	</section>

	<div
		class="mt-6 space-y-5 border-t border-border pt-6 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16"
	>
		{#if kind !== 'password'}
			<h2 class="text-2xl font-extrabold tracking-[-0.03em]">{PASSWORD.kinds[kind]}</h2>
		{/if}

		{#if kind === 'password'}
			<div>
				<div class="flex items-baseline justify-between gap-4">
					<label for="length" class={label}>{PASSWORD.length}</label>
					<span class="text-sm font-semibold tabular-nums">
						{PASSWORD.characters(password.length)}
					</span>
				</div>
				<input
					id="length"
					type="range"
					min={SHORTEST}
					max={LONGEST}
					bind:value={password.length}
					class={range}
				/>
			</div>
			<div class="flex flex-col">
				<label class={checkRow}>
					<input type="checkbox" bind:checked={password.upper} class={checkbox} />
					{PASSWORD.upper}
				</label>
				<label class={checkRow}>
					<input type="checkbox" bind:checked={password.digits} class={checkbox} />
					{PASSWORD.digits}
				</label>
				<label class={checkRow}>
					<input type="checkbox" bind:checked={password.symbols} class={checkbox} />
					{PASSWORD.symbols}
				</label>
				<label class={checkRow}>
					<input
						type="checkbox"
						bind:checked={password.plain}
						aria-describedby="plain-hint"
						class={checkbox}
					/>
					{PASSWORD.plain}
				</label>
				<p id="plain-hint" class="text-sm text-muted">{PASSWORD.plainHint}</p>
			</div>
		{:else if kind === 'passphrase'}
			<fieldset>
				<legend class={label}>{PASSWORD.language}</legend>
				<div class="flex gap-1 rounded-full border border-control-border p-1">
					{#each ['english', 'indonesian'] as const as each (each)}
						<label class="relative grow cursor-pointer">
							<input type="radio" bind:group={language} value={each} class="peer sr-only" />
							<span class={pill}>{PASSWORD.languages[each]}</span>
						</label>
					{/each}
				</div>
			</fieldset>
			<div class="flex items-center justify-between gap-4">
				<label for="passphrase-words" class="text-sm font-medium">{PASSWORD.words}</label>
				{@render stepper(
					'passphrase-words',
					passphrase.words,
					(next) => (passphrase.words = next),
					FEWEST_WORDS,
					MOST_WORDS
				)}
			</div>
			<fieldset>
				<legend class={label}>{PASSWORD.separator}</legend>
				<div class="flex gap-1 rounded-full border border-control-border p-1">
					{#each SEPARATORS as each (each)}
						<label class="relative grow cursor-pointer">
							<input
								type="radio"
								bind:group={passphrase.separator}
								value={each as Separator}
								class="peer sr-only"
							/>
							<span class={pill}>{PASSWORD.separators[each]}</span>
						</label>
					{/each}
				</div>
			</fieldset>
			<div class="flex flex-col">
				<label class={checkRow}>
					<input type="checkbox" bind:checked={passphrase.capitals} class={checkbox} />
					{PASSWORD.capitals}
				</label>
				<label class={checkRow}>
					<input type="checkbox" bind:checked={passphrase.number} class={checkbox} />
					{PASSWORD.number}
				</label>
			</div>
			<p class="text-sm text-muted">
				<a
					href={PASSWORD.credits[language].url}
					rel="external"
					class="underline underline-offset-4 hover:text-text"
				>
					{PASSWORD.credits[language].text}
				</a>, {PASSWORD.credits[language].license}.
			</p>
		{:else if kind === 'pin'}
			<div class="flex items-center justify-between gap-4">
				<label for="pin-length" class="text-sm font-medium">{PASSWORD.length}</label>
				{@render stepper(
					'pin-length',
					pinLength,
					(next) => (pinLength = next),
					FEWEST_DIGITS,
					MOST_DIGITS
				)}
			</div>
		{/if}

		<p class="text-sm leading-relaxed text-muted">{PASSWORD.fair}</p>

		<!-- The other kinds, quiet until one is picked: each row says what it makes. -->
		<section aria-labelledby="shelf-heading" class="pt-3">
			<h2 id="shelf-heading" class="text-lg font-extrabold tracking-[-0.02em]">
				{kind === 'password' ? PASSWORD.shelf : PASSWORD.shelfElse}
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
								{PASSWORD.kinds[other]}
							</span>
							<span class="text-right text-sm text-muted">{PASSWORD.kindsFor[other]}</span>
						</button>
					</li>
				{/each}
			</ul>
		</section>
	</div>
</div>
