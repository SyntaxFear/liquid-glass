# HANDOFF

**1 January 2027: 4.34.3 is live** (`main` 854ca631), and 4.34.2 before it on the same day. 37 rounds of hunting over the 100 new components (folders r22 to r58, briefs `.work/HUNT22.md` to `HUNT58.md`); round 58 found no A, which was the owner's mark to stop and publish. The four small things left then are repaired in 4.34.3 (1 January 2027, asked for by the owner), together with the home page: the map, the weather and the dock among its first ideas.

**29 December 2026: 100 more components are live (4.31.0 to 4.34.0).** How they were built and judged: `.work/NEW.md`, `.work/NEW-STATUS.md`. The dates of the history were spread once more that day; branches from before it (`new100/*` and older) hold the old history and are never merged in again.

**Changed since this was written (25 December, evening).** The site is made to go online at https://liquidglasskit.vercel.app from `main` (`vercel.json`); the original's visitor counter, sponsors, donation band and logo are out of it. `main` is now `consistency` without `.work/` and this file: after a change is on `consistency`, merge it into `main` and take those two out again. The history was written anew once more, dates spread over the three weeks before, so commits named below by an id may not be found. New on the site: a landing page (`src/site/landing/`), and the skill, the MCP server and the prompts (`mcp/`, `src/docs/prompts.ts`).

Written 25 December 2026, when the owner stopped the work in the middle of round 11. It is meant for a Claude that knows nothing of what came before. Read it whole, then `AGENTS.md` (one line for every component and shared part, and the rules of the code), then `.work/HUNT.md` to `.work/HUNT11.md`.

**State in five lines**
- 120 components (98 ours, 22 of the original author's) are built, documented in English, and pass every standing test on commit `168b646` of the old history (same files as `3e1832d` of the new one; after it only generated text changed).
- Rounds 1 to 10 of the hunt are finished; everything they called "must be fixed" is repaired.
- Round 11 was stopped unfinished. It has about six probable faults, **at least one made by round 10** (labels squeezed to a few letters). None is repaired. See section 7.
- All of it is on the branch `consistency`. Nothing of it is on `main`, no pull request exists, no site is online.
- The owner said "stop then stop and do no more work". **Do not start until they ask.**

---


> 2026-12-25: the site and the docs are in English only, by the owner's word. No Turkish text anywhere; `src/site/i18n.ts` is `src/site/config.ts`, the routes stand in `src/routes/`, and `content.ts` holds plain strings. Old `/tr` links go to the English page (`vercel.json`). 2026-12-26: the original's author is named in the two LICENSE files alone, where MIT asks for it; the footers say, small and with no link, what the kit was inspired by.

## 1. What this is, for whom, and the goal

**The project.** Liquid Glass UI: a kit of React components drawn in liquid glass by a WebGL2 engine of its own, with a docs site in English, a shadcn registry and an agent skill. MIT. It is the owner's public fork (`SyntaxFear/liquid-glass`) of the original Liquid Glass (liquidglass.onemorethink.dev). Behaviour comes from UI SDK (`@ui-sdk/react` and `@ui-sdk/core`, pinned at `0.1.0-beta.13`), the look from the kit. React 19, Tailwind 4, Vite 8, TanStack Start, pnpm.

**The owner.** GitHub `SyntaxFear`. They are not reading code; they look at the components and judge them by feeling. They write short messages with many typos: read them for what they mean. Pronouns not stated: use they/them.

**Who the kit is for.** Developers who install components into their projects with the shadcn CLI (or copy the folder), and through them everyone who visits those sites.

**The goal.** First (the night before this session): 93 new components beside the original's, in exactly its style. Then, and still: every component feels as if one hand had made it. Ours use our own parts inside, look the same, move the same, and have no faults. The work goes in rounds until a round finds nothing that must be fixed.

---

## 2. The owner's rules, preferences and corrections, in their words

In the order they were written. The first eight come from the session before this one, as its handoff quoted them; that handoff was written by Claude and says so.

| Words (as typed) | What it means for the work |
| --- | --- |
| "make sure to report me every 10 min and give me super small report of finished work, with full competion eprcentage as well" | From the building night. Later replaced by every 5 minutes, and those reports ended with the first job. |
| "so how much time is needed estimated to finish everyhting ?" / "waht si left waht are you doing now ?" / "can i go ?" | They want to know where things stand, and to be able to leave. |
| "before pushin anywhere, i check all the compoent. one by one and ahve feeling that we are not using our owe compeont inside our component where we can use them and some of them is not in same style at all not ahve same animation and liek taht there is not feeling of consisncy for some component could you double check thaht and fix them please, make sure to double check eeach component and fix all of them to ahve cosnsinscy feeling for each compeont please make sure to to be 100000% sure for this whenver you will come back to me" | **The main request.** Our own parts inside our components, one style, one animation, every single component double-checked, and be sure before coming back. |
| "wait can we continue this process on the cloud ?" / "if we can conitnue this preocss on the cloud then lets move it in the cloud and then we can run as much agent as will be needed a dn will not be restristed on 3 subagent" | Work in the cloud, with as many agents as are useful. |
| "no problem to see unisfished work we if we can do it elts do it" | Unfinished work may be seen on the public fork (branch `consistency`). |
| "tell me super shrotly please" | **Answers very short.** |
| "are you workin on it ?  reprot me rpgoress every 5 min please" | Regular progress during long work. (Ended with the first job; nobody has asked for it again.) |
| "why are you using lolca testing when we can sue cloud one" and "and nwo you are starting too mcuh session on my local computer inste to sue cloud  env" | **Correction.** Nothing on their computer, and do not open many sessions: six judge sessions had appeared in their list. Promised then: no new cloud sessions. Agents run inside the one session. |
| "make sure to move everythign of this liqeuid glass proejc ton cloud please" | Done: the code was identical in both places. |
| "Leave them on my Mac" | The old notes of the building night (`liquid-glass-work`) stay on their Mac. Do not copy or touch them: they hold private things such as folder names, and this repo is public. |
| (picture of Phone Input's list) "for exmapel here it still ahve differen scroll then our scroll should be why ?  si this correct or its a problem ?" and (picture of Combobox) "here as well" | **Correction.** The browser's grey scroll bar showed where our own belongs. Tests had hidden it. |
| "so make sure to check all the compoent for this kind of probelma dn fix all fo them  to be 100%s ure" | A fault that is found once is looked for in **all** components. |
| "ok can you start 10 subagent who will find inconsisntency between compone tand then amke sure to fix their finding make sure to work in this loop until  everyhtign will be fixed and there will no be component with problems" | **The loop**: agents find, we fix, again, until a round finds nothing. |
| "make sure to provide me before and after screenshot as well for evidences" | **Before and after pictures** for every group of repairs. |
| "are you still working ?" / "do you need antthing from me" | Say plainly what runs and what is needed of them. |
| "Keep Select at 48 px" | Decided: `GlassSelect` stays 48 px although fields are 40. |
| "tell me progress super shorltly please" / "adn estiamted finihisng time" / "tell me latesat report" / "is everythign finsihed or not ?" / "so how many commits are there at all ?" / "tell me estimated finishing time  as well" | Short, honest answers with a time. "Finished" only when it is. |
| "ok make sure to split into small commit and commits date spread into between last 3 weeks  randomly" | Done on 25 December, see section 3. |
| "show me visually both first how they are and how they will be" | A question about looks comes **with a large before/after picture**. The first picture had been too small. |
| "Keep both as they are" | Decided: the two loading marks (ring, eight strokes) and the two ways a chevron points stay. Never bring them up again. |
| "Stop starting new work and stop all running agents. Then go back over this whole session … write HANDOFF.md …" and "without merging or publishing. Tell me the branch name, then stop and do no more work." | This file. |

They also ran `/autocompact keep all` once, which is a setting and no request.

**Limits carried over from the earlier handoff and kept all along** (written by Claude there, never contradicted by the owner)
- Not without asking: a push to `main`, a pull request to the original author's repository, putting the site online.
- Never let a test be heard: browsers muted, no real microphone, only a made-up silent stream.
- Commits only as `SyntaxFear <126801808+SyntaxFear@users.noreply.github.com>`. Never the owner's private e-mail address, in no file and no request.
- The original's own components keep their look. A plain fault in them may be repaired.
- Replies: result first, plain words, no jargon, at most one question.
- The owner's Mac was reachable during this session. It was looked at once and never changed; do not use it.

**Rules I set myself and told the owner**
- Since round 6: no new machinery for a small flaw. A small one is repaired only if it is one line and proven.
- A missing case goes into the standing test first, and the test must fail on the old version.
- No page of a test reaches the outside. The built site carries the original author's visitor counter (`v.akalan.dev`); a few test visits reached it before the rule. `lib.cjs` refuses every address that is not this machine.

---

## 3. How we work

**The phases so far**
1. *Building night* (before this session): 93 components, rules in `.work/RULES.md`, checking in `.work/REVIEW.md`.
2. *Consistency pass* (24 December, morning): a rulebook (`.work/STYLE.md`), an agent that attacked it, eleven builders with a family of components each (`.work/BUILD.md`), then judges with scores (`.work/JUDGE.md`).
3. *Hunts* (since 24 December, afternoon): the loop the owner asked for. Rounds 1 to 11.

**A round**
1. The lead (the main session) writes `.work/HUNT<n>.md`: what the last round repaired, what is decided and not to be reported again, the rules.
2. Hunters start as subagents of the same session, in the background: ten at first, five to eight later. Each has one subject, a folder `.work/out/hunt/r<round>-<number>/`, one browser at a time, and **edits no source**. One of them always reviews the code of the round before.
3. A hunter hands back findings with a tried repair and the script that shows it. **A** = must be fixed: a visitor or developer meets it in normal use and calls it wrong or loses something; run twice; one sentence saying who meets it. **B** = small; five at most, each with a tried one-line repair. "No A" is a good answer.
4. The lead notes them in `.work/out/hunt/round<n>.md`, checks each one, and repairs it (since round 8 mostly by its own hand; before, "fixers" in worktrees by `.work/FIX.md`).
5. New cases go into the standing tests and are run on the new version (must pass) and the old one (must fail).
6. A before/after picture goes to the owner, numbered. Numbers used: 1 to 162.
7. Changelog (`RELEASES` in `src/docs/content.ts`), the line in `AGENTS.md`, commit, push.
8. The full check (section 4), then the owner's gallery, then the next round. **The loop ends when a round finds no A.**

**Judges** worked only in phase 2: six cloud sessions of their own (archived since) and two subagents, none of whom had built what they judged. Every component was judged at least twice. There have been no scores since the hunts began: a round counts A and B instead.

**What the rounds found**

| Round | Must be fixed | Of those, made by the round before |
| --- | --- | --- |
| 1 | about 100 findings, not split into A and B | |
| 2 | about 70 findings, not split | |
| 3 | 9 | 3 |
| 4 | 17 | 5 |
| 5 | 12 | 5 |
| 6 | 18 | about 3 |
| 7 | 13, and one left over from round 6 (chat) | 1 |
| 8 | 5 | half of one |
| 9 | 5 | 1 small one |
| 10 | 8 | 0 (three small ones came from round 9) |
| 11 | stopped, see section 7 | at least 1 probable |

**Branches**
- `main` = what is online: `consistency` without `.work/` and `HANDOFF.md`. The original as forked is `581f1af`.
- `consistency` = everything. Pushed after every step.
- Helper branches (`fix-*`, `snap-*`, `backup-real-dates`) and 74 worktrees under `.work/trees/` existed only on the machine of this session. All their code is in `consistency`.

**Commits**
- Small, in plain words, author as above, ending with the attribution lines the session is given. A commit whose tests still run says so.
- **On 25 December the history was written anew at the owner's request**: 321 commits became 646, large ones cut by component (10 files at most, but for joins), dates spread at random over 4 to 25 December. So the dates are not the real ones, some commits are dated before the author's commit they build on (23 December), and a commit in the middle may not build. The files at the end were identical. The tool is `.work/tools/respread.py <base> <full id of the tip>`; it prints a new tip and touches no branch. The owner was told that later commits carry their real dates and that everything can be spread once more at the very end: ask before doing it. The old history with real dates is not on GitHub.
- Never `git stash` with worktrees. After a merge conflict, nothing else until it is resolved (a file with conflict marks was pushed once).

**Publishing**
- Nothing is published. The owner's private gallery is an artifact only they can open (section 9). Rebuild: `cd .work/gallery && node_modules/.bin/vite build`; check with `node .work/out/gal.cjs`; then `publish_files` with `index.html`, `app.js`, `app.css` from `.work/gallery/dist/` and the live version as `base_version`. Say "updated", never "published".

---

## 4. How a component is built and checked

**What a component is.** One file in `src/components/liquid-glass/`, examples in `src/docs/demos/`, a page in `src/docs/content.ts` (props table, `verb`, `signature`, `when`), a registry entry, its place in `src/docs/kinds.ts` and in README's table, a line in `AGENTS.md`. The rest (Markdown, registry JSON, the skill's reference, routes) is generated by `pnpm build`; the regenerated `skills/liquid-glass/references/` has to be committed.

**How it is built** (`.work/STYLE.md`, short): one button look on the page (`GlassButton`) and one on glass (`GlassSoftButton`: 28, 32, 40, 48 px); content rests on `GlassPanel`; never glass on glass; small repeated things are `PLATE`; fills are 5, 10 or 15 % of the text's colour; hover and press as the original; menus grow out of their button; reduced motion is opacity only; behaviour comes from UI SDK wherever it has the part.

**Setup on a new machine:** clone to `/home/user/liquid-glass` (the tools use absolute paths), then `.work/setup-work.sh`. That script was written for this handoff and **has not been run on an empty machine**; its parts were. Playwright with Chromium must be there. Once, for the comparison: `for th in light dark; do for i in 0 1; do node .work/tools/all.cjs old old $th $i/2; done; done`.

**The standing tests.** `<tree>` is `main` (the working copy) or a worktree in `.work/trees/`. All are run after every round; the ones near a change after every repair.

| Test | Command | Pass mark |
| --- | --- | --- |
| Types | `npx tsc --noEmit` | only the known errors in `dialog-lab.tsx` |
| Build | `pnpm build` in tree `docs3` | `131 static page(s) OK` |
| React's rules | `.work/tools/hooks.sh <tree>` | `HOOKS PASS` |
| General check: the rules a machine can read (head comment, exports, imports, motion, examples) and the props tables, for the 93 components of the building night; then the types | `CHECKER=1 node .work/tools/check.cjs <tree> all` | `CHECK PASS` |
| Sizes: every case in which a user's own size once lost | `PART=1..5 node .work/tools/sizes.cjs <tree>` | all 5 parts |
| Typing: 55 controls, all common ways to hold a value | `node .work/tools/typing.cjs <tree>` | `ALL 55 PASS` |
| Taps | `node .work/tools/taps.cjs <tree>` | `ALL PASS` |
| Finger scrolls, also slanted | `PART=0/4..3/4 node .work/tools/scroll.cjs <tree>` | all 4 parts |
| Forced colours, server page | `node .work/tools/settings.cjs <tree>` | `ALL PASS` |
| Chat scrolling | `SLOW=1 node .work/tools/scroller.cjs <tree>` | `ALL PASS` |
| Streaming text | `node .work/tools/arriving.cjs <tree>` | `ALL PASS` |
| A lost graphics context | `cd .work/out/hunt/r7-4; node lab.cjs <tree> ../../../tools/lost.cjs` | `ALL PASS` |
| Forms | `cd .work/out/hunt/r8-2; node lab.cjs <tree> s4.cjs` | `ALL PASS` |
| Grounds: controls on light and dark cards | `node .work/tools/ground.cjs <tree>` | `ALL PASS` |
| Ways: about 35 common ways of writing and using, from rounds 9 and 10 | `cd .work/out/hunt/r9-2; PROD=1 SCENES=ways node lab.cjs <tree> ways.cjs` | `ALL PASS` |
| Every piece of code in the docs compiles after its page's own commands | `SITE=1 node .work/tools/copy.cjs <tree>` | 125 of 125 pages |
| Ten real installs into new Next.js and Vite projects, opened in a browser | `bash .work/tools/install.sh <tree>` | 10 of 10 |
| Comparison with the original, 58 of its examples, light and dark | `all.cjs`, then `diff.cjs old-light <name>-light sheet.png` | 49 of 58 identical, and only the nine known ones differ (list below) |
| **All of it** | `.work/tools/full.sh docs3 r11` | about an hour on 4 cores |

*The known differences from the original:* Button Group is exactly 32, 40, 48 px (four examples); a running clock; Switch's and Slider's small grey words are darker so that they can be read; two that show today's date.

*Two tests that fail now and then on a busy machine, and pass alone:* "a flick" in `scroller.cjs` and "Wayfare" in `scroll.cjs` (Navbar). Run them alone, on the old version too, before believing them.

**Other tools:** `try.cjs <tree> <script>` runs a script of yours on a demo page (`BARS=1` shows scroll bars as on a Mac with a mouse, `nogl: true` is fast); `eye.cjs` and `sheets.cjs` take pictures; `shoot.cjs` takes light, dark, phone and no WebGL2 and audits contrast (4.5:1), names, targets and overflow at 390 px; `consistent.cjs <tree>` checks the rulebook (it lists about 78 old exceptions, reasons in `.work/KNOWN.txt`: only what is new against the version before counts); `.work/out/evidence/two.py` lays before and after side by side.

**The judges' score** (`.work/JUDGE.md`): 100 points: own parts used 20, surface and light 20, sizes, corners and type 15, colour and contrast 15, hover, press and focus 10, opening, closing and reduced motion 15, the examples 5. **95 passes, twice in a row, from judges who had not built it.** Below 95 it goes back with the exact change named. All results: `.work/notes/scores.md`.

**Not testable here, never claimed:** Safari, Firefox, a real phone, a real microphone, a real screen reader, real smoothness (the graphics are computed by the processor).

---

## 5. Every component, its status and its last score

All 120 are finished, documented and part of the last green full check (25 December, before round 11). The scores are the judges' last ones, all from **24 December before the hunts**; nothing has been scored since, though most components were changed afterwards. "Open from round 11" names the unverified findings of section 7.


**Buttons and tools**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `button` | original | not scored: the original is the measure | none known |
| `action-button` | original | not scored: the original is the measure | R11-2.1 |
| `slide-to-confirm` | original | not scored: the original is the measure | none known |
| `button-group` | original | not scored: the original is the measure | none known |
| `toggle` | ours | 98 | none known |
| `toggle-group` | ours | 98 | none known |
| `split-button` | ours | 98 | none known |
| `copy-button` | ours | 98 | none known |
| `floating-action-button` | ours | 97 | none known |
| `toolbar` | ours | 97 | none known |
| `action-bar` | ours | 99 | none known |

**Finding one's way**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `navbar` | ours | 97 | none known |
| `navigation-menu` | ours | 97 | none known |
| `sidebar` | ours | 98 | R11-5.2 (to check) |
| `tab-bar` | original | not scored: the original is the measure | none known |
| `tabs` | original | not scored: the original is the measure | none known |
| `breadcrumb` | ours | 97 | none known |
| `table-of-contents` | ours | 98 | none known |
| `pagination` | ours | 98 | none known |
| `stepper` | ours | 98 | none known |
| `command` | ours | 99 | none known |
| `search` | original | not scored: the original is the measure | none known |

**Forms and fields**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `form` | ours | 97 | none known |
| `field` | ours | 97 | R11-1.1 |
| `input` | original | not scored: the original is the measure | none known |
| `input-group` | ours | 97 | none known |
| `textarea` | ours | 97 | none known |
| `number-input` | ours | 97 | none known |
| `password-input` | ours | 96 | none known |
| `phone-input` | ours | 96 | none known |
| `otp-input` | ours | 99 | none known |
| `tags-input` | ours | 97 | none known |
| `editable-text` | ours | 97 | none known |
| `rich-text-editor` | ours | 97 | none known |
| `file-upload` | ours | 97 | none known |
| `image-cropper` | ours | 95 | none known |
| `signature-pad` | ours | 96 | none known |

**Choosing**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `switch` | original | not scored: the original is the measure | R11-1.1 |
| `checkbox` | original | not scored: the original is the measure | R11-1.1, .2 |
| `radio-group` | ours | 98 | R11-1.1 |
| `choice-card` | ours | 99 | none known |
| `select` | original | not scored: the original is the measure | none known |
| `native-select` | ours | 97 | none known |
| `combobox` | ours | 96 | none known |
| `multi-select` | ours | 96 | none known |
| `listbox` | ours | 98 | none known |
| `tree-view` | ours | 98 | R11-5.1 |
| `slider` | original | not scored: the original is the measure | R11-1.2 |
| `knob` | ours | 97 | none known |
| `color-picker` | ours | 97 | none known |
| `rating` | ours | 98 | none known |
| `emoji-picker` | ours | 98 | none known |

**Dates and times**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `calendar` | ours | 97 | none known |
| `date-picker` | ours | 96 | R11-4.1 |
| `date-range-picker` | ours | 98 | R11-4.1 (to check) |
| `time-picker` | ours | 98 | R11-4.1 |
| `date-reel` | original | not scored: the original is the measure | R11-4.1 |
| `event-calendar` | ours | 96 | R11-5.1 |

**What opens**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `dropdown-menu` | original | not scored: the original is the measure | none known |
| `menu` | original | not scored: the original is the measure | none known |
| `context-menu` | ours | 97 | none known |
| `menubar` | ours | 97 | none known |
| `popover` | original | not scored: the original is the measure | none known |
| `tooltip` | ours | 100 | none known |
| `hover-card` | ours | 100 | none known |
| `popconfirm` | ours | 97 | none known |
| `dialog` | original | not scored: the original is the measure | R11-1.3 |
| `sheet` | ours | 97 | none known |
| `floating-window` | ours | 98 | none known |
| `lightbox` | ours | 97 | none known |
| `tour` | ours | 99 | none known |

**News and waiting**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `toast` | original | not scored: the original is the measure | none known |
| `alert` | ours | 99 | R11-3.1 |
| `banner` | ours | 97 | none known |
| `empty-state` | ours | 98 | none known |
| `progress` | ours | 98 | none known |
| `progress-circle` | ours | 96 | none known |
| `top-loading-bar` | ours | 95 | none known |
| `spinner` | ours | 97 | none known |
| `skeleton` | ours | 99 | none known |
| `status-dot` | ours | 97 | none known |
| `badge` | original | not scored: the original is the measure | none known |

**Lists and figures**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `table` | ours | 98 | none known |
| `data-table` | ours | 98 | none known |
| `filters` | ours | 96 | none known |
| `item` | ours | 95 | R11-5.1 |
| `description-list` | ours | 97 | none known |
| `timeline` | ours | 96 | none known |
| `sortable-list` | ours | 99 | R11-5.1 |
| `kanban` | ours | 98 | R11-5.1 |
| `chart` | ours | 96 | none known |
| `stat` | ours | 96 | none known |
| `number-ticker` | ours | 97 | none known |

**Content and layout**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `card` | original | not scored: the original is the measure | none known |
| `avatar` | ours | 98 | none known |
| `avatar-group` | ours | 98 | none known |
| `chip` | ours | 98 | none known |
| `kbd` | ours | 98 | none known |
| `separator` | ours | 97 | none known |
| `typography` | ours | 98 | none known |
| `code-block` | ours | 97 | none known |
| `qr-code` | ours | 98 | none known |
| `marquee` | ours | 99 | none known |
| `accordion` | original | not scored: the original is the measure | R11-3.1 |
| `collapsible` | ours | 99 | none known |
| `scroll-area` | ours | 98 | none known |
| `resizable-panels` | ours | 98 | none known |
| `aspect-ratio` | ours | 99 | none known |
| `compare-slider` | ours | 98 | none known |
| `sweep` | original | not scored: the original is the measure | none known |

**Media and conversation**

| Component | Whose | Last score | Open from round 11 |
| --- | --- | --- | --- |
| `video-player` | ours | 98 | none known |
| `audio-player` | ours | 98 | none known |
| `voice-input` | ours | 97 | none known |
| `message-scroller` | ours | 95 | none known |
| `message` | ours | 98 | R11-3.1 |
| `marker` | ours | 98 | none known |
| `attachment` | ours | 98 | none known |
| `prompt-input` | ours | 98 | none known |
| `questionnaire` | ours | 98 | none known |
| `trace` | ours | 96 | none known |
Beside these: `carousel`, the original's 23rd component, is kept out of the menus by its author on purpose (question for the owner in section 8). Building blocks without a page of their own: `GlassPanel`, `GlassSoftButton`, `GlassScrollBar`, `GlassCounter`, `GlassFieldList` and the others that `AGENTS.md` lists.

The kit as a whole was judged twice side by side on 24 December: "It now looks mostly like the work of one hand", then 96 of 100: "I could not tell from the look which components were there first". Agents of rounds 3, 5, 6 and 7 asked again whether it feels, looks or moves like one kit and answered yes each time.

---

## 6. Decisions, why, and what was tried and rejected

**Decided by the owner:** Select 48 px; loading marks and chevrons stay as they are; unfinished work may be seen on the fork; old notes stay on the Mac; commit dates spread.

**Decided by the lead**
- *The original at `581f1af` is the measure of style.* Ours go to it, never the other way round.
- *One meant button in a surface is blue.* Popover's own black one stays, as the original has it.
- *Message, audio bubble, Timeline's marks are `PLATE`; Kanban's columns are quiet wells:* no pane for each of many.
- *Every scrolling box has our own scroll bar.* Browsers in tests hide theirs, so tests show them now.
- *A user's own size always wins*, by one table of helpers in `glass-parts.tsx`. It was repaired in rounds 3, 4, 5 and 6 until it became simpler instead of longer, with a standing test.
- *Combobox:* an option's exact name typed and the field left counts as chosen.
- *Image Cropper:* the wheel zooms only with Ctrl or Cmd, or once the cropper has the focus.
- *A press on the dim shuts only the uppermost thing* (round 10): otherwise a list and the whole form went together.
- *With a value and an `onChange` both given, the value is the user's* (round 10): Switch, Checkbox, Radio Group and Slider no longer show what the app refused.
- *Another library's popup inside our Dialog* is explained in the docs (`container`), not worked around in the kit.
- *Slider and what is like it run left to right on every page*, icons included.
- *Phone Input waits while an input method composes.*
- *The registry hands files out as `registry:file` under two header lines*, because the shadcn CLI rewrote our code and broke new projects.

**Tried and rejected**
- Stepper's wells as `PLATE`: back to glass caps.
- Extra width in Copy Button for "Not copied": taken out.
- A least width for fields (round 5): caused worse faults, taken out in round 6. "AM" may touch the clock in a very narrow time field because of that; left.
- Several special cases for when a deleted Item folds: replaced by one rule.
- Catching clicks after a pane opens for scripts too: it swallowed people's automatic tests; only real clicks are held back now.
- The first repair of the chat that stopped following (round 7): did not help (14 of 75 lost against 8 of 75). The cause was found by recording 75 answers: "arrived" was said before UI SDK had heard of the push. Now 144 of 144.
- `bottom-…!` on Dialog: overruled people's own places; the `!` went.
- A label that breaks anywhere (round 10): probably wrong, see section 7, .1.
- The ring everywhere and one way for chevrons: offered, declined by the owner.
- Judges on machines of their own: good for speed, but they filled the owner's list of sessions. Not again.

**Left on purpose, do not report again:** all lines marked LEFT, DECIDED or "Left" in `.work/out/hunt/round*.md`. The ones most often met: rows under one that your code removes jump in Listbox and Tree View; what opens over a pane pictures the page and not the pane; a menu shut by a press outside leaves the focus on `body`; Progress fills from the left on a right-to-left page; "osterreich" does not find "Österreich" (UI SDK); a date without slashes that does not exist, such as 30 February, becomes another date (UI SDK); two presets for the same day make a warning; the browser has no Georgian month names.

**Mistakes worth remembering**
- A test that passes proves nothing until it has failed on the old version. Several of mine had passed for wrong reasons.
- Faults hide where our examples do not go: other people's ways of writing, other libraries, languages, whole apps.
- Look at the picture before sending it. "Before" and "after" differed twice only because Slide to Confirm nudges its thumb every few seconds.
- Four cores: never start many type checks or browsers at once; it slowed everything down and made good tests fail.
- `npm install` in a folder without a `package.json` lands one level up; a second Playwright there stops all tools.

---

> **State on 26 December 2026: the loop is over.** The owner then said yes to two changes to the original's components (06:39 UTC): Select's placeholder is grey, and Checkbox, Switch and Slider show no demo words without a `label`. So Select's demos with a placeholder now differ from the original on purpose. Round 20 found nothing that must be fixed. Rounds 11 to 20 are repaired; what each found and left is in `.work/out/hunt/round11.md` to `round20.md`, and all of it is in the changelog under 4.30.7. The kit is English only, the site is online (https://liquidglasskit.vercel.app), and `main` is what is online. Sections 7 and 8 below are from 25 December and kept for the record: of section 8 only the questions to the owner (point 8, without the first and the last) and what cannot be tested here (point 9) are still open. Newest standing cases: `r9-2/ways.cjs`, `LAST=3`. Gallery: the state after round 20.

> **26 December, later: every page held against its component.** Nine readers went through all 120 pages (brief `.work/DOCS21.md`, findings in `.work/out/hunt/r21-*/patches.cjs`): about 100 sentences corrected and ten small faults repaired, all under 4.30.9. New standing checks, both in `full.sh`: `node .work/tools/props.cjs main` (every props table against the types and defaults; lines that read differently and are right stand in `props-known.txt`) and `r9-2/found.cjs` (`SCENES=found`). Left as it is: a tooltip that lies under a still pointer inside a Message Scroller stops the wheel until the pointer moves.

## 7. Round 11: found so far, and unfinished

Five hunters ran for about 25 minutes and were stopped; none handed in a report. What they had is in `.work/out/hunt/round11.md`, with commands and tried repairs, and their scripts in `.work/out/hunt/r11-1` to `r11-5`. **It is unreviewed, nothing is repaired, and no severity was given.** In the order I would check it:

1. **Made by round 10: labels squeezed to a few letters.** Beside a full-width field, "Notifications" of a Switch is 30 px wide instead of 79. Repair tried: `wrap-break-word` instead of `wrap-anywhere`. Two cases remain open with it (a `horizontal` Field in a very narrow place, a `w-fit` Field).
2. **A time typed on a 12-hour clock turns wrong when the page changes to a 24-hour language:** 2:30 PM becomes 02:30 in the field, and the next step saves 02:31. Time Picker, Date Picker, Date Reel, probably Date Range Picker. Repair tried in three.
3. **Scrolling with a pen from a Kanban card moves the card.** One word in three files (and Item's swipe). Repair tried.
4. **What is as wide as its place is nearly 0 px in a Message bubble, an Alert with title and text, an Accordion item** (a Progress, a video, a table). Repair tried for the bubble.
5. **Action Button behind an open Dialog can still take the focus.** Repair written, not confirmed; the original has it too.
6. **Small ones made by round 10:** `null` as a value ticks a Checkbox; links and small buttons in a dialog's footer became 48 px tall; a soft button's hover may stay after a tap.

What the round had already found **right**: a press on the dim with a list open, for 11 to 18 kinds of popup in Dialog and Sheet.

**Not reached at all:** the community site, the end of the booking, dark pages; half of the containers (Toolbar, Sidebar, Navbar, Resizable Panels, Kanban, Event Calendar, Floating Window, Prose); half of the props; turning a tablet, mouse and finger in turn on a touch laptop, and everything about speed on a slow computer.

---

## 8. What is left, in order

**When the owner says go on**
1. Check and repair the six points above, the first one before all others, since round 10 made it. Test first (`ways.cjs`), then the repair, then pictures from number 163 on.
2. Finish round 11 with the subjects not reached (the briefs are in `.work/notes/prompts.md`, at the end), or start them anew.
3. The full check, the changelog, the gallery (it shows the state **after round 9**, not round 10).
4. Next rounds until one finds nothing that must be fixed.

**At the end of the loop**
5. A last full check and build; commit the regenerated reference.
6. Take `.work/` and this file out of the branch before it goes into `main`: they are scaffolding, and `.work/` had been taken out once before. It was put back only so that nothing is lost with this machine.
7. If the owner wants it, spread the commit dates once more.
8. A short closing message, and these questions:
   - Merge `consistency` into `main` of the fork? (Asked twice, not answered.)
   - Select's placeholder looks like a chosen value (full white). Make it grey? I would.
   - The original's Checkbox, Switch and Slider come with demo words ("Remember this device", "Notifications", "Volume"). Remove them? I would.
   - Make Carousel public? Its author keeps it hidden.
   - Slide to Confirm confirms on a quick flick past the half. The original's design; it matters for payments.
   - A plain button that waits only dims, where the others show a mark.
   - Which web address will the site have?
9. Ask them to try what cannot be tested here: Safari and Firefox; on an iPhone the Lightbox, the chat and a Dialog with the keyboard open; a video that starts by itself; how smooth it feels.

**Before a site goes online** (not started)
- Replace the original author's name, sponsors, domain and **visitor counter**: `src/routes/__root.tsx` (the counter, line 45 at the time of writing), `src/site/sponsors.tsx`, `src/site/chrome.tsx`, `src/site/config.ts`, `src/routes/index.tsx`, `src/docs/content.ts`, `public/robots.txt`, `README.md`, `.github/FUNDING.yml`.
- The install commands point to `liquidglass.onemorethink.dev`, which does not have our 98 components.

**Known bugs and gaps, small, left for now**
- A focus ring's white band around the original's buttons without WebGL2.
- The original's vertical Carousel example touches its frame on a phone; bar charts with long names show only some of them there.
- OTP Input's cells turn red when a code is only missing.
- "Reduce transparency" is not answered; text at 200 % mixes sizes that grow with sizes that do not; a dark page prints pale.
- In the cropper about every fifth press of an arrow key does nothing; the Emoji panel at 288 px cuts its last column.
- Calendar, Tree View, Toggle and Chip do not go off with a disabled Field. Editable Text in a disabled fieldset opens a field nobody can write in.
- In a shadow root or an iframe the glass is a flat fill.

---

## 9. Links, tasks, secrets

- **Gallery** (private, only the owner can open it): https://claude.ai/artifact/NcbmZ7Bim7wtW1hCQaRHxh. Slug `af085ed5-fc84-45c8-997c-7eec0d3dc9ce`, live version `1798205857-2c1e` (after round 9).
- **Repository:** https://github.com/SyntaxFear/liquid-glass, branch `consistency`: https://github.com/SyntaxFear/liquid-glass/tree/consistency. `main` is the original.
- **The original:** its site is liquidglass.onemorethink.dev; its author is named in the two LICENSE files alone.
- **A site of our own:** none.
- **Pull requests:** none.
- **Scheduled tasks:** none. The five-minute report was the only one and was deleted on 24 December.
- **Running agents or sessions:** none. The six judge sessions are archived.
- **Secrets:** none are needed to build, test or push from a Claude cloud session with access to the repository. A site would need its host's own (the original uses Cloudflare Pages); no host is chosen and no name exists yet.

**Where the notes are**

| | |
| --- | --- |
| `.work/STYLE.md`, `RULES.md`, `KNOWN.txt` | the rulebook, how code and examples are written, the exceptions |
| `.work/BUILD.md`, `REVIEW.md`, `JUDGE.md`, `FIX.md`, `HUNT*.md` | the briefs |
| `.work/notes/prompts.md` | every instruction given to an agent or a judge, in order |
| `.work/notes/scores.md` | every score, with the change the judge asked for |
| `.work/out/hunt/round1.md` to `round11.md` | every finding, what was done, what was left |
| `.work/out/hunt/r*/` | the hunters' scripts and scenes (without pictures and built sites) |
| `.work/out/reports/` | the builders' reports of the consistency pass |
| `.work/tools/`, `.work/deps/` | the tests and the packages they need |
| `.work/gallery/` | the source of the gallery |

**Not in the repository:** the pictures (they were sent to the owner in the chat), built sites, the packages the hunters had installed, and the old history with its real dates.
