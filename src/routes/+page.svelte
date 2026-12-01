<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Arrow from '#lib/Arrow.svelte';
	import Seo from '#lib/Seo.svelte';
	import ToolSymbol from '#lib/ToolSymbol.svelte';
	import {
		DESCRIPTION,
		ELSEWHERE,
		ELSEWHERE_HEADING,
		HEADING,
		INDEX,
		IN_PROGRESS,
		SOURCE_LABEL,
		NAV,
		SOURCE_URL,
		TITLE
	} from '#lib/content.js';
	import { actionLine, field, secondaryButtonOnPage } from '#lib/styles.js';
	import {
		aToZ,
		findTools,
		markRecent,
		readRecent,
		RECENT_KEY,
		RECENT_SHOWN,
		type ToolId
	} from '#lib/tools.js';
	import { loadDraft } from '#lib/draft.js';
	import { calculateBill, formatMoney } from '#lib/split-bill.js';
	import { sharedFromHere } from '#lib/share.js';

	// What this visitor already has, read from what the browser keeps, after the page loads:
	// nothing new is kept, and nothing is sent anywhere. The page is the same for everyone until
	// then. A bill in progress is said in Split bill's field, since it lives on the device; a bill
	// shared from this device is what left it, so it is said under what leaves.
	let draft: string | undefined = $state();
	let shared: { text: string; action: string; bill: string } | undefined = $state();
	onMount(() => {
		const kept = loadDraft();
		if (kept) {
			const { bill } = kept;
			const total = bill.items.length
				? formatMoney(calculateBill(bill).grandTotal, bill.currencyCode)
				: undefined;
			draft = IN_PROGRESS.draft(bill.people.length, bill.items.length, total);
		}
		const ids = sharedFromHere();
		if (ids.length) {
			shared = {
				text: IN_PROGRESS.shared(ids.length),
				action: ids.length === 1 ? IN_PROGRESS.openIt : IN_PROGRESS.openLatest,
				bill: ids[0]
			};
		}
	});

	// Every tool as a field of the same size, A to Z. The ones opened lately on this device move to
	// the front, and the first two take the leading tones, by the rules on .tool-field in app.css:
	// the page is the same for everyone, and static/theme.js marks the root before it's drawn.
	const fields = $derived(
		aToZ()
			.flatMap((group) => group.tools)
			.map((tool) => ({
				...tool,
				line: tool.id === 'split-bill' && draft ? draft : tool.line,
				start: tool.id === 'split-bill' && draft ? IN_PROGRESS.continue : tool.start
			}))
	);

	// The tools opened lately, read when the page runs, so the page's own order (which keyboard and
	// screen reader follow) matches what's shown. Read from storage rather than the root's marks,
	// since another tab may have opened a tool since; the marks are put right too.
	let recent: ToolId[] = $state([]);
	onMount(() => {
		try {
			recent = readRecent(localStorage.getItem(RECENT_KEY)).slice(0, RECENT_SHOWN);
		} catch {
			recent = [];
		}
		markRecent(recent);
	});
	const leading = $derived(
		recent
			.map((id) => fields.find((tool) => tool.id === id))
			.filter((tool): tool is (typeof fields)[number] => Boolean(tool))
	);
	const rest = $derived(fields.filter((tool) => !recent.includes(tool.id)));

	// The search under Flint's name: the tools that answer it, under the field, as it's typed.
	let typed = $state('');
	const found = $derived(typed.trim() ? findTools(typed) : []);
	function go(event: SubmitEvent) {
		event.preventDefault();
		if (found[0]) void goto(resolve(found[0].path as '/'));
	}
	/** A field's hairlines, right and below, in the page's border color. */
	const hairlines = 'shadow-[1px_0_0_var(--color-border),0_1px_0_var(--color-border)]';
	const arrowMove = 'transition-transform duration-200 motion-safe:group-hover:translate-x-1';
</script>

<Seo title={TITLE} description={DESCRIPTION} path="/" />

<!-- The index: Flint's name, its line and a search, then every tool as a field of the same size,
     and what never leaves the device below. -->
<div
	class="mx-auto max-w-6xl px-5 pt-2 pb-8 sm:px-8 sm:pt-6 sm:pb-10 lg:flex lg:items-start lg:justify-between lg:gap-10 lg:pt-4 lg:pb-6"
>
	<div class="flex flex-wrap items-baseline gap-x-10 gap-y-2">
		<!-- From 1024px a step below the tools' names, so the fields lead the page. Below that, where
		     the fields are half the width and their names set to fit, Flint's name leads. -->
		<h1 class="text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl md:text-4xl lg:text-3xl">
			{HEADING}
		</h1>
		<p class="max-w-xl text-lg leading-snug text-muted sm:text-2xl">{INDEX.intro}</p>
	</div>
	<!-- The same search as "All tools": by name, or by what someone wants done. Beside Flint's line
	     from 1024px, so every start stays on the first screen, held at the top of the row, so the
	     field stays put and its answers only ever grow downward. -->
	<form class="mt-5 max-w-xl lg:mt-3 lg:w-96 lg:shrink-0 xl:mt-5" onsubmit={go} role="search">
		<label for="index-search" class="sr-only">{NAV.search}</label>
		<input
			id="index-search"
			type="search"
			bind:value={typed}
			placeholder={NAV.search}
			autocomplete="off"
			spellcheck="false"
			enterkeyhint="go"
			class={field}
		/>
		<ul aria-live="polite" class="empty:hidden">
			{#each found as tool (tool.id)}
				<li class="border-b border-border">
					<a href={resolve(tool.path as '/')} class="group flex min-h-12 items-start gap-3 py-2.5">
						<ToolSymbol tool={tool.id} class="mt-0.5 size-5 shrink-0" />
						<span>
							<span class="block font-semibold underline-offset-4 group-hover:underline">
								{tool.name}
							</span>
							<span class="block text-sm text-muted">{tool.line}</span>
						</span>
					</a>
				</li>
			{/each}
		</ul>
		{#if typed.trim() && !found.length}
			<p class="mt-2 text-sm text-muted">{NAV.noMatch(typed.trim())}</p>
		{/if}
	</form>
</div>

<!-- Two to a row on a phone, three from 1024px. Each field draws the hairlines on its right and
     below into a 1px gap, so a row that isn't full leaves page, not a gray block; the grid clips
     the lines past its edges. The headings show only once tools have been opened on this device. -->
<div
	class="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden border-t border-border lg:grid-cols-3"
>
	<!-- In reading order once the page has loaded: "Opened lately" and its tools, then "A to Z" and
	     the rest. Before that the page is the same for everyone, the headings first and every tool
	     A to Z, and the rules on .tool-field show the same order; keyboard and screen reader follow
	     the page's own order, so it's put right as soon as the page runs. -->
	<h2 class="recent-heading col-span-full px-5 pt-6 pb-3 font-bold {hairlines} sm:px-8">
		{NAV.recent}
	</h2>
	{#each leading as tool (tool.id)}
		{@render toolField(tool)}
	{/each}
	<h2 class="rest-heading col-span-full px-5 pt-8 pb-3 font-bold {hairlines} sm:px-8">
		{NAV.aToZ}
	</h2>
	{#each rest as tool (tool.id)}
		{@render toolField(tool)}
	{/each}
</div>

{#snippet toolField(tool: (typeof fields)[number])}
	<section
		data-tool={tool.id}
		class="tool-field group relative flex flex-col bg-bg {hairlines} px-4 pt-6 pb-6 sm:px-8 sm:pt-8 lg:min-h-[24rem]"
		aria-labelledby="{tool.id}-name"
	>
		<ToolSymbol tool={tool.id} class="size-7 sm:size-9" />
		<h3
			id="{tool.id}-name"
			class="mt-3 text-xl leading-[1.05] font-extrabold tracking-[-0.03em] break-words underline-offset-4 group-hover:underline sm:mt-4 sm:text-3xl lg:text-4xl"
		>
			{tool.name}
		</h3>
		<!-- With a bill in progress, Split bill says that bill here instead, in three lines kept
		     for it, so nothing moves when it arrives after the page loads. -->
		<p
			class="mt-2 text-sm leading-snug sm:mt-3 sm:text-lg {tool.id === 'split-bill'
				? 'min-h-[3.9em]'
				: ''}"
		>
			{tool.line}
		</p>
		<h4 class="mt-4 text-xs font-bold text-muted sm:text-sm">{INDEX.leavesHeading}</h4>
		<p class="mt-1 text-sm leading-snug sm:text-base">{tool.leaves}</p>
		{#if tool.id === 'split-bill'}
			<!-- A bill shared from this device, in room kept for it, so nothing moves when it arrives;
			     above the field's own link, so it takes its own press. -->
			<p class="mt-2 min-h-14 text-sm">
				{#if shared}
					{shared.text}
					<a
						href={resolve(`/split-bill#bill=${shared.bill}`)}
						class="group/shared relative z-10 {actionLine}"
					>
						{shared.action}<Arrow
							class="transition-transform duration-200 motion-safe:group-hover/shared:translate-x-1"
						/>
					</a>
				{/if}
			</p>
		{/if}
		<!-- The way into the tool, in rose with the arrow; it stretches over the whole field, so
		     the field takes the press anywhere. -->
		<a
			href={resolve(tool.path as '/')}
			class="{actionLine} mt-auto self-start pt-5 text-sm font-bold after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-(--focus) sm:text-lg"
		>
			{tool.start}<Arrow class={arrowMove} />
		</a>
	</section>
{/snippet}

<!-- Under the fields: what never leaves the device, then the bigger tools on sites of their own,
     and the source that proves it all. -->
<div class="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 lg:pt-16 lg:pb-24">
	<section aria-labelledby="stays-heading">
		<h2 id="stays-heading" class="text-xl font-bold sm:text-2xl">{INDEX.stays.heading}</h2>
		<ul class="mt-4 grid gap-x-10 gap-y-3 sm:text-lg md:grid-cols-3">
			{#each INDEX.stays.facts as fact (fact)}
				<li class="leading-snug">{fact}</li>
			{/each}
		</ul>
	</section>

	<div
		class="mt-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-border pt-6 lg:mt-16"
	>
		<div>
			<h2 class="font-bold">{ELSEWHERE_HEADING}</h2>
			{#each ELSEWHERE as app (app.url)}
				<p class="mt-2">
					<a href={app.url} rel="external" class="group {actionLine}">
						{app.label}<Arrow class={arrowMove} />
					</a>
					<span class="block text-sm text-muted">{new URL(app.url).host}</span>
				</p>
			{/each}
		</div>
		<a href={SOURCE_URL} rel="external" class="group {secondaryButtonOnPage}">
			{SOURCE_LABEL}<Arrow class={arrowMove} />
		</a>
	</div>
</div>
