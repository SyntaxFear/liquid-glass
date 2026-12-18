# Every component against its documentation (26 December, asked for by the owner)

"Check all components and each documentation, if every documentation correctly explains each of them; test each component."
You take the pages named in your task. Repo: /home/claude/liquid-glass (the tools say /home/user/liquid-glass, the same folder). Read `AGENTS.md`'s lines on your components, and `.work/HUNT.md` (how A and B are told apart, how scripts are run). Your folder: `.work/out/hunt/r21-<your number>/`. You edit NO source, commit nothing, install nothing, start no agents. One browser script at a time, each about a minute.

For each page, in this order:
1. Read the page as its reader gets it: `skills/liquid-glass/references/components/<slug>.md` (made from `src/docs/content.ts`), then the component's file in `src/components/liquid-glass/` whole.
2. **Every sentence, every row of the props table, every default, number, key and name of a part is a claim.** Find the line of code that makes it true, or try it. Numbers (px, ms) too. What UI SDK does is in `node_modules/@ui-sdk/react/dist/`. The lines on your pages in `.work/out/props21.txt` were found by a machine and are only hints: most are right as they stand (a default taken further in, a function shown by its answer). Say which are really wrong.
3. **Does it explain the component?** To somebody who has never seen it: what it is and when to take it, how to keep its value, every prop one needs in ordinary use, what a form sends, what the keyboard does, what to do for a name. Something important that the page never says is a finding. So is a sentence nobody can understand (these pages are written densely: only report one that a developer would really misread, with a plainer one). Do not ask for more words where the page is right and clear.
4. **Test it**: open its examples (`node .work/tools/try.cjs main <script>`, demo ids are the files in `src/docs/demos/`) and use them: mouse, finger at 390 px, keyboard, light and dark; what the page says they show must happen. Look at one picture of each example in light and one in dark or on the phone (put many on one sheet).

Decided, never report: Select is 48 px, two loading marks, the directions of the chevrons, and what is LEFT in `.work/out/hunt/round11.md` to `round20.md`. The original's look, shader numbers and springs stay. English only. Do not touch or report the lines that credit the original or its address: another thread does that.

Hand back, under 45 lines:
- Wrong docs: page, what it says, what is true (file:line), the new words.
- Missing in the docs: page, what, the words to add and where.
- Faults of a component: A or B as in HUNT.md, who meets it, how to see it, the repair you tried.
- Pages that are right: only their names. What you could not try.
And one file `patches.cjs` in your folder: `module.exports = [['<path from the repo root>', `old`, `new`], …]`, every `old` found exactly once in that file, copied from the file and not from the Markdown (`src/docs/content.ts` escapes quotes). Test it with a copy: `node .work/tools/patch.cjs --dry .work/out/hunt/r21-<n>/patches.cjs`.
