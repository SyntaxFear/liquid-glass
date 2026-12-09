# One kit, one hand: the consistency pass

Read this first, then `AGENTS.md`, then `.work/RULES.md`. Branch: `consistency`. This folder (`.work/`) is scaffolding: take it out in the last commit.

## What the owner asked (24 December 2026)

> I checked all the components one by one and have the feeling that we are not using our own components inside our components where we can, and some of them are not in the same style at all, do not have the same animation. There is no feeling of consistency for some components. Double-check that and fix them, double-check EACH component and fix all of them. Be 100000% sure of this whenever you come back to me.

Earlier, still valid: new components must be in exactly the same reference, style and animation as the original kit and follow its strict rules; double-check every agent's work; never let a test be heard; replies to the owner are short and plain, no jargon. Agents: as many as are useful (the old limit of 3 to 4 was for the Mac). The owner said it is fine that unfinished work is visible on this branch. NOT allowed without asking: pushing to `main`, a pull request to the original author's repository, deploying the site.

## What is what

- The original kit, the only measure of style: commit `581f1af` (`git show 581f1af:src/components/liquid-glass/<file>`). Its components: Button, Action Button, Button Group, Tabs, Tab Bar, Badge, Slide to Confirm, Card, Search, Input, Checkbox, Range Slider, Switch, Select, Dropdown Menu, Popover, Menu, Dialog, Accordion, Toast, Date Reel, Carousel, Sweep.
- Ours: the other 98 (`.work/spec.cjs` has 93; plus Radio Group, Textarea, Tooltip, Sheet, Progress). All 121 demos to look at: `.work/ids.txt`.
- Pictures of all of them as they are now, from a Mac with a graphics card: `.work/before/all-01…10`, twelve to a sheet, in the order of `ids.txt`.

## What was found so far (measured in the source, and looked at)

**1. Hand-made buttons.** Inside our components stand about 70 raw `<button>`s in about 40 looks: heights 20, 24, 28, 32, 36, 40, 44, 48 px; hover greys of 5, 6, 8, 10, 12 and 15 %; opacities of 55, 60 and 70 %; round, `rounded-md`, `rounded-[6px]`, `rounded-lg`, `rounded-xl`; some shrink under a press and some do not. The original has ONE look for a button that lies inside a surface, in four sizes, each with `data-glass-pick`, which makes the engine light the glass around the press:

| Size | From | Classes |
| --- | --- | --- |
| 28 px | Search's chips | `h-7 px-2.5 text-[13px] font-medium` |
| 32 px | Toast's actions | `h-8 px-3.5 text-[13px] font-semibold` |
| 40 px | Popover's actions | `h-10 px-5 text-sm font-semibold` |
| 48 px | Dialog's buttons | `h-12 px-5 text-[15px] font-semibold` |

all of them: `rounded-full bg-current/10 hover:bg-current/15 transition-[background-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100`, the kit's focus ring, `data-glass-pick`. The bare form (Toast's close): no fill, `opacity-70 hover:opacity-100`. Rows of a list: Menu's row (`h-10 rounded-2xl px-3.5`, highlight `bg-current/10`, `data-glass-item`).

Raw buttons without the light of a press (`data-glass-pick` missing), without the shrink, or both: attachment, audio-player, avatar-group, banner, breadcrumb, calendar, chip, collapsible, data-table, editable-text, event-calendar, file-upload, filters, floating-window, form, item, kanban, lightbox, marker, message, navbar, number-input, prompt-input, questionnaire, sidebar, signature-pad, sortable-list, time-picker, tour, trace, video-player, voice-input. (The list is from a script: look at each.)

**2. Flat boxes where the kit is glass.** Next to the original these have no glass at all, a white or grey box instead: Table, Data Table, Item, Tree View, Listbox, Sortable List, Kanban, Scroll Area's and Resizable Panels' demos, Sidebar, Event Calendar, Description List, Code Block, Chip, Attachment, Message, Audio Player's bubble, Trace, Status pills, the Stepper's and Timeline's marks, Collapsible, Choice Card, File Upload's rows, Avatar Group's "+7", Compare Slider's black labels, Attachment's black crosses. This is most of "not the same style at all".

**3. Several of our own parts are not used where they exist.** To go through for every component: Button, Button Group, Tabs, Badge, Chip, Kbd, Spinner, Skeleton, Empty State, Separator, Status Dot, Progress and Progress Circle, Counter, Avatar, Tooltip, Popover, Menu, Dialog, Sheet, Card, Checkbox, Radio, Switch, Slider, Input, Input Group, Field, Scroll Area, Copy Button, Item, Collapsible, Calendar, Listbox, Pagination. A close, a "more", a previous/next, a status pill, a count, a hairline, a shortcut, a loading mark, an empty list, a scroll box: each is ONE part of the kit and never drawn again.

**4. Motion.** The original's: a press swells glass on `SPRINGS.press`, hover on `SPRINGS.hoverX/Y`; small surfaces come and go as Tooltip's `POP`; a menu grows out of its trigger (GlassPopup); a lens travels with `SPRINGS.slide`; soft controls 150 ms; content that changes swaps with `GlassSwap`; numbers roll with `GlassCounter`; a panel folds as Accordion's. List every `transition`, `duration`, `ease`, `@keyframes`, `animate(` in our files, and bring what is not one of these to the one it stands for.

## How to go about it

1. **Setup:** `.work/setup.sh`, then look at `.work/out/first.png`. A machine in the cloud has no graphics card, so Chromium draws WebGL in software: looks right, runs slower, tells nothing about smoothness. Playwright's `webkit` stands in for Safari there, which it is not quite; say so in the end.
2. **The rulebook, before any repair.** Read the original's 23 components whole and write `.work/STYLE.md`: which part to use for what (a decision table: "a button on the page", "a button in a surface", "a row", "a panel of content", "a small label", "a thing that is picked", "a status", "a close"…), sizes, type, greys, radii, light, motion, with the line of the original that proves each. Decide there what a panel of content is made of (GlassCard's materials: which one, for reading text on it at 4.5:1, for hundreds of rows, for one inside another: no glass on glass). Then build the few shared parts that are missing: one soft button (exported, with `size`, `variant` quiet / bare / solid, `asChild`, round when it only has an icon), one close, one row, one panel. Have a fresh agent attack the rulebook against the original's pictures before anybody builds on it.
3. **Every component, none left out.** Split the 98 by family, each agent in its own git worktree (`git worktree add .work/trees/<name>`), with the rulebook. For each component: list its parts, replace what the kit has, fix surface, sizes, greys, radii, light and motion, keep its behaviour, keyboard and props (names may not change; new variants may be added), update its demos where these draw their own panels or buttons, then the docs in `src/docs/content.ts` where they say otherwise. What must stay different is written down with its reason.
4. **Machine check:** write `.work/tools/consistent.cjs`, which fails on a raw `<button>` outside the shared parts (allowed ones listed with a reason), a hover grey, a height, a radius, a duration or an easing that is not in the rulebook, a plain white panel, a glyph drawn again. It must pass for all.
5. **Judges, not the builders:** for every component a fresh agent that did not touch it sees it (closed, open, hovered, pressed as frames, light, dark, phone) beside the original's nearest component, and scores it on a fixed list: own parts used, surface, light, sizes, type, greys, radii, hover and press, opening and closing, motion under reduced motion, demo. Below 95 of 100 it goes back with what to change. Repeat until every component has 95 or more from two different judges in a row.
6. **Then as a whole:** all of them on one page (`.work/gallery`), and one more look for the one that stands out. The original's own components must look as they did (`tools/all.cjs` and `diff.cjs` against `581f1af`; known differences: Button Group is exactly 32 / 40 / 48 px, Action Button's arrow under reduced motion).
7. **Nothing broken:** `node .work/tools/check.cjs main all`, `npx tsc --noEmit` (two known errors in `dialog-lab.tsx`), `pnpm build` (258 pages), behaviour tried again by hand-written tests for whatever changed (keyboard, focus, forms, touch, RTL, dark, no WebGL2, 390 and 320 px without a sideways scroll).
8. **Release:** a patch entry in `RELEASES` (EN + TR); commit to `consistency` and push it often. Rebuild the gallery and update the owner's private page, if the artifact tools are there: "Liquid Glass components", slug `af085ed5-fc84-45c8-997c-7eec0d3dc9ce` (files index.html, app.js, app.css; it runs in a sandboxed frame without network; say "updated", never "published").

Come back to the owner only when it is finished: what was changed, how it was proved, what could not be tried. Short, plain words, one question at most.

## The tools (`.work/tools`, all take `main` or the name of a worktree in `.work/trees`)

`eye.cjs <tree> out.png <cols> <width> <demo[:dark][:phone]> …` pictures side by side · `shoot.cjs <tree> <demo …>` light, dark, phone, no WebGL2, with an audit · `try.cjs <tree> <file> [firefox]` runs a test of yours: `module.exports = async ({ open, ok, browser }) => …` · `all.cjs <tree> <name> <light|dark> <i>/<n>` every demo · `diff.cjs <a> <b> sheet.png` compares two such runs · `sheets.cjs` contact sheets · `check.cjs`. `SLOTS=6` lets more of them run at a time. The gallery: `cd .work/gallery && node_modules/.bin/vite build`.
