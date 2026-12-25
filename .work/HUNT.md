# Hunting inconsistencies between components

The owner opened the kit after 98 components had "passed" and in a minute found one: the lists of Phone Input, Combobox and a dozen others showed the browser's own grey scroll bar where the kit has a scroll bar of its own (repaired: `glass-scroll-bar.tsx`). Every judge had missed it, because each looked at one component at a time, at rest, in a test browser that hides scroll bars. So: **you look at ONE KIND OF THING ACROSS ALL COMPONENTS**, not at one component.

Owner's words: "we are not using our own component inside our component where we can", "some of them is not in same style at all, not have same animation". Then: "find inconsistency between components and fix their findings … until there will be no component with problems".

## How
1. Read `.work/STYLE.md` (what was decided), `AGENTS.md` ("The components added since 4.1" and "Rules"), `.work/KNOWN.txt` (exceptions with their reason: a reason can be wrong, say so if you can show it).
2. **Make a complete table of your subject for all components** in `src/components/liquid-glass/` (about 120, the original's included; the list of main demos is `.work/ids.txt`): the value each one has, read from the source and MEASURED in the browser (computed styles, rectangles, times). The odd ones out are your candidates. No component skipped: say how many you covered.
3. Look at every candidate as the owner would: open it, use it with a real mouse, wheel and keys, and put it in ONE picture beside the component it should match. Look at your pictures yourself.
4. Think of what the test browser does not show of his computer: a Mac with a mouse whose scroll bars are always visible (`BARS=1` in the environment shows them here), Turkish and Georgian words, a long list, a small window, a value already filled in, an open popup near an edge.

A finding is real only if (a) a visitor or a developer would notice it, or it is a fault, and (b) you saw or measured it. "Different on purpose" with a good reason is no finding. Do not pad: none is a fine answer. Do not hand in taste. The ORIGINAL's components (those in `.work/trees/old/src/components/liquid-glass`, commit 581f1af) are the measure: ours go to theirs, theirs keep their look (a plain fault in them may be named).

## Tools (absolute paths; run from anywhere)
- `node /home/user/liquid-glass/.work/tools/try.cjs main <script.cjs>`: your script is `module.exports = async ({ open, ok }) => {…}`; `open('glass-select-basic', { theme:'dark', phone, reduced, nogl, dir:'rtl', width, height })` gives a Playwright page with that demo. Head the file with `process.env.BARS='1'` or set it in the environment to see scroll bars. `nogl: true` is much faster (no glass drawn): use it for measuring; use WebGL only for pictures.
- `node …/tools/eye.cjs`, `shoot.cjs`, `sheets.cjs`: see their heads.
- Your scripts and pictures go to `/home/user/liquid-glass/.work/out/hunt/<your number>/`. Nothing else is written: **edit no source file, commit nothing**.
- 4 cores for ten of you: ONE browser run at a time each, many demos in one run, each run under 100 seconds, `timeout 110` in front. No `tsc`, no `pnpm build`, no check.cjs. Do as much as you can by reading. Never let a sound be heard, no real microphone. Never install anything.
- Do not start agents of your own.

## Report (your final message, under 70 lines)
How many components covered; then a table, most noticeable first: `# | component(s) | what one sees, with the measured value and what it should be | exact repair: file:line, from → to (tried? how) | noticeable 1-5`. Then what you checked and found alike (one line per thing), and what you could not see.
