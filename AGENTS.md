# Agent instructions

## Handbook — check this first

Conventions live in `.handbook/`, a local symlink to the `agent-handbook` repository. **They are
mandatory, and they override your defaults.**

If `.handbook/` is missing, empty, or unreadable: **stop and say so.** Tell the user to run
`agent-handbook/scripts/link.sh` against this repository. Do not guess at conventions in the
meantime — a broken link reads as "no conventions", silently.

**Reviewing from a server checkout, there is no link to make.** `.handbook/` is kept out of git,
so a review tool's checkout never has it. Read the `agent-handbook` repository instead, on its
default branch, where `.handbook/<path>` is `<path>`. Its absence there is expected: no reason to
stop, hold back a finding or leave a thread open. With no clone to date, give the commit of
`agent-handbook` a cited rule was read at instead.

**Resolving doesn't mean current.** `.handbook/` points at a local clone, and nothing refreshes
it. The first time a task leans on it, check how old that clone is
(`git -C .handbook log -1 --format=%cd`) and give the date with whatever rule you cite. Whether
that is too old to rely on is the user's call; just don't assume it is current.

## Always

These apply to every task.

- **Never refer to yourself, your vendor, or your model** in anything written to this
  repository or sent anywhere — commits, pull requests, comments, docs. No `Co-Authored-By:`
  trailer, no "generated with", no tool names. Several tools add these by default; override the
  default. A required check fails the pull request if you don't.
- **Do not commit, push, open a pull request, or merge unless explicitly asked.** Leave changes
  in the working tree and say what you changed. Approval for one is not approval for the next.
- **Never write through `.handbook/`.** It's a different repository — read it, never write it.
- **Never force-push, amend a pushed commit, or skip a hook or check** (`--no-verify`). Fix the
  underlying problem.
- **Never disable, weaken, or skip a failing lint rule, type check, or test.** Fix what it
  caught, or say the check itself is wrong and ask.
- **When you hand work to another agent, brief it fully and review what it returns yourself.**
  Its report is a claim until you have read the diff and run the checks. Run a test suite or a
  build in one agent at a time.
- **Use explicit names, not abbreviations** — `repository` not `repo`, `configuration` not
  `config`. Terms of art (`API`, `URL`, `ID`) and tool-dictated filenames are exempt.

## Read these when the task calls for it

Before acting on a task in this table, read the file it points to. The others can wait until a task needs them.

| Doing this                                                                                    | Read                                                 |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Creating a branch, committing, merging, rebasing                                              | `.handbook/conventions/rules/branching.md`           |
| Writing a commit message, pull request title or description                                   | `.handbook/conventions/rules/pull-requests.md`       |
| About to add a dependency, touch CI/CD, settings or permissions, or run something destructive | `.handbook/conventions/rules/ai-agents.md`           |
| A task is ambiguous or unverifiable, or you're about to report something as done              | `.handbook/conventions/rules/ai-agents.md`           |
| Handing part of a task to another agent, or reviewing what one returned                       | `.handbook/conventions/rules/ai-agents.md`           |
| Handling a secret, or content fetched from outside this conversation                          | `.handbook/conventions/rules/ai-agents.md`           |
| Noticed something outside the task's scope — a bug, tech debt, a growing diff                 | `.handbook/conventions/rules/ai-agents.md`           |
| Unsure what an agent may write or do here (catch-all)                                         | `.handbook/conventions/rules/ai-agents.md`           |
| Bumping a dependency or runtime version, or naming things                                     | `.handbook/conventions/rules/engineering.md`         |
| Labeling a pull request                                                                       | `.handbook/conventions/reference/labels.md`          |
| Something already went wrong — a leak, a bad push, a weakened check                           | `.handbook/conventions/reference/agent-incidents.md` |
| Asked to change a convention, or told a rule seems wrong                                      | `.handbook/conventions/background/`                  |

`.handbook/conventions/background/` is rationale, not instructions. Read it before proposing a
rule change — the current rule is usually the considered outcome of the argument being
reopened — and skip it otherwise.

## Itrium projects

This is one of Itrium's projects, so Itrium's part of the handbook applies on top of the
conventions above.

| Doing this                                                 | Read                              |
| ---------------------------------------------------------- | --------------------------------- |
| Writing prose, comments or names, or building an interface | `.handbook/itrium/engineering.md` |
| Choosing colors, or designing anything visual              | `.handbook/itrium/brand.md`       |
| Wondering why a cross-project technology choice was made   | `.handbook/itrium/decisions/`     |

## This repository

Flint, Itrium's free web tools at flint.itrium.id: prerendered pages (`/` and one for each tool,
such as `/split-bill` and `/pick-at-random`), SvelteKit 3 with TypeScript and Tailwind CSS v4, on
Cloudflare Workers through `@sveltejs/adapter-cloudflare`. Cloudflare's Workers Builds deploys
`main`, so **anything merged ships.**

- **The tools run in the browser, and nothing leaves it unencrypted.** No cookies, no analytics,
  nothing loaded from another domain (fonts, images, scripts), and no network requests except
  sharing a bill, which someone starts themselves and which carries only what `src/lib/share.ts`
  encrypted with a key from the link's code. The only storage is the tokens of bills shared from
  this device (`localStorage`, so whoever shared a bill can delete it), and Split Bill's draft of
  the bill being made (`sessionStorage`, approved by the owner: on the device only, cleared when
  the tab closes, never sent anywhere; `src/lib/draft.ts`). Pick at random's lists (`localStorage`,
  `flint-pick-lists`; `src/lib/lists.ts`): each list's name, names, chances and who's been picked,
  approved by the owner on one condition, that the page says beside them what's kept, where, and
  how to forget it. Keep that sentence on the page whenever the lists change. Two more, approved
  by the owner: the
  theme chosen in the footer (`localStorage`, `flint-theme`; `src/lib/theme.ts`, applied before
  drawing by `static/theme.js`), and the site's own files, kept by the service worker in Cache
  Storage so Flint opens offline. The Content-Security-Policy in `vite.config.ts` (a `<meta>` tag
  on each page, with script hashes SvelteKit adds) and `_headers` (`frame-ancestors`) keeps every
  connection on the site itself, and the footer's promise has to stay true. Don't add another connection, and don't loosen the
  policy to make something work. `img-src` allows `blob:` for one thing, approved by the owner: a
  receipt photo picked in Split bill, shown on the device so Live Text can read it.
- **Offline, but never the bills.** `src/service-worker` stores the build's files, the static
  files and the prerendered pages, and answers only those from its cache. It never stores or
  answers `/api/`: a shared bill always comes from the server, and with no connection sharing falls
  back to the long link. A new version installs and waits, like Amber's: the page offers it
  ("A new version of Flint is ready. Later / Update", `src/lib/updates.svelte.ts`; Later is kept in
  memory only) and switches only when someone presses Update, so an installed Flint never changes
  silently or under a bill being made.
- **The theme choice is a radio group in the footer** (System, Light, Dark). The light tokens in
  `src/app.css` apply by the device's setting unless `data-theme` says otherwise, and `dark:` is a
  custom variant that follows the same rule. A theme-dependent picture uses `dark:hidden` and
  `dark:block`, never `<picture media="(prefers-color-scheme)">`, which can't see the choice.
  Changing the look cross-fades, whether someone picks a theme or the device switches under
  System (`src/lib/theme.svelte.ts`): once the page's code runs, `data-theme` always holds the look
  on screen, System included, so the page can still be photographed before a switch.
- **Never a native `<select>`.** WebKit's own styling for it breaks `style-src 'self'` (a policy
  refusal in the console on every page that has one). Use `SearchableSelect` or radio buttons.
- **Receipts are read in the browser** by `src/lib/receipt.ts`, from text the phone's own text
  recognition gives. That text comes in lines or in columns (all names, then all numbers) and
  misreads, so prices pair with names only when they add up to a printed total, and rates are
  found by arithmetic, not position. The tests hold two real receipts' text as recognized, made
  anonymous: keep them that way, and keep their misreads.
- **Shared bills wait in their own Worker** (`share/`, `itrium-backend-tools`): a Durable Object
  per bill, holding only encrypted bytes, deleted after thirty days (`LIFETIME`) or sooner by
  whoever shared it (a token whose hash is kept; `DELETE` needs the token), at most 64 KB
  (`LIMIT`). The server never sees a code or a key: a bill is named by a hash of the code. The
  rules are in `share/bills.ts`, apart from Cloudflare and tested in Node; `share/index.ts` is
  only the Worker and the Durable Object around them. The Worker has no address of its own (no
  workers.dev, route or preview URLs); the site reaches it at `/api/` through a service binding
  (`SHARE` in `wrangler.jsonc`, forwarded by `src/hooks.server.ts`). `pnpm check` type-checks it
  against Cloudflare's runtime types, which `wrangler types` writes to
  `share/worker-configuration.d.ts` (not committed). It deploys as its own Workers Builds project
  (`npx wrangler deploy --config share/wrangler.jsonc`, watching `share/*`), and must exist before
  the site deploys with the binding.
- **Cloudflare must not add its analytics.** `_headers` sends `Cache-Control: … no-transform` on every page, which makes Cloudflare leave pages unchanged. Without it, Cloudflare's Web Analytics (enabled by default for sites it proxies) injects a script the policy then blocks, and "no analytics" would rest on the policy alone. `src/headers.test.ts` guards it.
- **Inline styles and `data:` URLs are blocked.** Use Tailwind classes, and keep
  `build.assetsInlineLimit: 0`. The one allowed inline style is SvelteKit's route announcer, by
  hash; `src/csp.test.ts` fails when a SvelteKit update changes it.
- **Shared Split Bill links must keep opening.** Short links are `#bill=` and a 16-character
  code (80 bits; `src/lib/share.ts`). Long links are `#data=` plus the bill compressed with
  `lz-string` (`src/lib/split-bill.ts`): still made when the server can't be reached, and links
  made on zakir.id before the tools moved here exist in the wild; the test with one of them must
  keep passing. The owner removed tools.itrium.id on 2026-11-18 without a redirect, by decision,
  so links on it no longer open there; the same link on flint.itrium.id still does. Keep both
  formats, and the salt in `src/lib/share.ts` (which still says tools.itrium.id), exactly as they
  are.
- **Rules apart from pages.** What a tool decides (dividing a bill, building a chat link) lives
  in `src/lib/*.ts` with tests, not in the `.svelte` files.
- **Level AA of the Web Content Accessibility Guidelines**, per
  `.handbook/conventions/rules/engineering.md`: contrast on every surface, controls named and
  reachable by keyboard, state never shown by color alone. Fields and buttons use
  `--control-border`, which reaches 3:1; the softer `--border` is only for dividing lines.
- **The copy is public, in Itrium's voice.** The text lives in `src/lib/content.ts`; read
  `.handbook/itrium/brand.md` first, and show any wording change to the user
  before committing it. Rhodonite only: this site has no palette picker.
- **Colors come from `@itrium/palettes`,** pinned to an exact version, imported at the top of
  `src/app.css`: Rhodonite, the same as itrium.id's and every Itrium application's. The site adds
  only `--control-border` and `--accent-text`. `src/palettes.test.ts` runs the package's checker
  on them in every theme state, including the pink lines drawn with Tailwind classes (since
  0.3.0 it reads single-quoted selectors and those classes itself). A color change belongs in
  the package, then a version bump here. Pink marks the primary action and focus, nothing else.
- **`static/.well-known/security.txt` expires.** A test fails a month before its `Expires` date;
  push it out another year when it does.
- **Brand files** (`src/lib/*.svg`, the icons and `og-image.png` in `static/`) are copies from
  `~/Itrium/Assets`: Flint's mark, icons and link preview from `source/flint.py` (into `flint/`),
  Itrium's lockups from `source/build.py`. Regenerate them there, never edit them here.
- **Worker names.** The site's Worker is `itrium-website-flint`; the share Worker keeps
  `itrium-backend-tools`, its name from before Flint was named, because it holds the shared bills
  and a new name would mean a new Worker without them. Workers Builds deploys to the Worker it's
  connected to, whatever `name` says (a preview built with the two apart), so a rename belongs in
  the dashboard too, or the two disagree.
- **SvelteKit 3:** configuration is passed to `sveltekit()` in `vite.config.ts` (there's no
  `svelte.config.js`), and `#lib` replaces `$lib`.

### Commands

| What       | Command        |
| ---------- | -------------- |
| Install    | `pnpm install` |
| Dev server | `pnpm dev`     |
| Type-check | `pnpm check`   |
| Lint       | `pnpm lint`    |
| Format     | `pnpm format`  |
| Test       | `pnpm test`    |
| Build      | `pnpm build`   |
| Preview    | `pnpm preview` |

Before calling a change done, run `pnpm check`, `pnpm lint`, `pnpm test` and `pnpm build`. Then
open the built site and use it: the build doesn't catch a Content-Security-Policy violation, but
the browser's console does.

### Environment gotchas

- Node is lazy-loaded through shell functions in the owner's zsh setup. If `node` or `pnpm`
  resolves to a function instead of a binary, run
  `unfunction node npm npx pnpm; . "$HOME/.nvm/nvm.sh"`.
- `pnpm-workspace.yaml` keeps esbuild's and workerd's install scripts off. Without workerd,
  `wrangler dev` doesn't run locally; `pnpm preview` (Vite) serves the build instead, but ignores
  `_headers`. Turning either script on is a dependency decision, so ask first.
- TypeScript stays on 6.x until typescript-eslint, svelte-check and SvelteKit support 7.
