# Building a new component (from 28 December 2026: the 100 after the first 120)

Levani, 28 December: "validate them as well with all the edge cases … to be 100% sure that everything will be stable", "small commits", and: "we should follow strict consistency, like before, and should follow our guideline which we have already". So nothing about the style is new. **`STYLE.md` is the law, `RULES.md` says how code, demos and docs are written, `AGENTS.md` what each part is and must keep.** What `RULES.md` says of trees, handoff folders and three builders is over; this file replaces it. The original's components at `581f1af` are the measure of the look.

## 0. Your machine
The tools use absolute paths: the repository must lie at `/home/user/liquid-glass`. Is it elsewhere: `mkdir -p /home/user && mv <there> /home/user/liquid-glass && ln -s /home/user/liquid-glass <there>`. Then `.work/setup-work.sh` once (about a minute). Never install a browser, never start another Playwright. Four cores: one or two browser runs at a time. No sound is ever heard, no real microphone or camera, no page of a test reaches the outside.

## 1. Who edits what
- Your branch comes from `consistency` and is named in your task. Push after every commit; nobody else pushes to it.
- You edit only: your files in `src/components/liquid-glass/`, your demos in `src/docs/demos/`, and `.work/new/<slug>.*`.
- **Shared files are the lead's**: `content.ts`, `kinds.ts`, `prompts.ts`, `find.ts`, `index.ts`, README, AGENTS.md, the skill, `engine.ts`, `glass-parts.tsx`, `glass-layer.tsx`, `glass-popup.tsx`, every component that is there already, `.work/tools/`. Need an export or an optional prop there: put the exact text (file, from, to, why) under `## shared` in your handoff and, so that you can go on, make that same small edit in a commit of its own that says "Shared:" first. It must change nothing for whoever does not use it.
- **Look before you build.** Does another component of the 100 or the 120 already have the part? Import it. Two builders need the same new part: say so in your thread, the lead decides whose it is.

## 2. The order of the work
1. Read this file, `STYLE.md`, `RULES.md` (from "What is glass" on), the lines in `AGENTS.md` of the components yours will stand on, and those components whole. Read the UI SDK types of the primitive if there is one (`node_modules/@ui-sdk/react/dist/<name>.d.ts`).
2. Decide on paper, at the top of `.work/new/<slug>.md`: the one thing it does that no other component does; which kit part is each piece of it (a table: piece → part); what is glass (what is touched, what opens) and what is plain (what is read); props with the kit's names; keyboard; what a phone gets; what reduced motion and no WebGL2 get.
3. Build. Then demos, then scenes and test, then the pages' texts.
4. Commit each step by itself (first working version; keyboard; motion; each demo; test; docs text; each repair). Real dates, plain words, one idea each, author `SyntaxFear <126801808+SyntaxFear@users.noreply.github.com>`, the attribution lines of your session at the end. Push each.
5. All checks of section 5, look at every picture, then say "ready" in your thread to the lead with the numbers.

## 3. What it must be
- **One hand.** Put it in one picture beside its nearest relative of the original (`eye.cjs`). If one can tell which was there first, it is not done.
- Never drawn by hand if the kit has it: buttons, soft buttons, panels, cards, rows, chips, crosses, chevrons, glyphs, counts, tooltips, popovers, menus, lists, empty and loading states, avatars, separators, scroll bars, messages of errors. No glass on glass. One host per list, none per row.
- Sizes 32 / 40 / 48 px; the type, greys, corners, curves and times of `STYLE.md` and nothing between them. A number that is truly its own has `// kit-ok: <why>`; "it looks good" is no reason.
- Prop names: the list in AGENTS.md ("One thing has one name"). `value` / `defaultValue` / `onValueChange`, `null` for none; words are props in English with defaults; `locale` from the page; `className` on the root, and the user's size wins (`ownWidth`, `noWider`, `upTo` … of `glass-parts.tsx`).
- Packages: only React, UI SDK and the kit. An outside package only where the lead has said yes (Map, PDF Viewer, Code Editor, Barcode Scanner).
- Comments and docs as in the kit: why, in plain short sentences. No count of components anywhere. No name of the original's author. No other product's name or logo as if it were ours. The public code says nothing of these notes.

## 4. Edge cases: what twenty rounds of hunting found, as a list to go through
Every line was a real fault at least once, most of them several times. Go through all of it for each component and write in the handoff, under `## edges`, one short line for each block: tried how, or "does not apply" with why.

**The value**
- With `value` and `onValueChange` the value is the parent's: one that refuses, one that answers 80 ms or 2 s late, one that rounds, one that answers `undefined` or `null` (`next ?? undefined`), one that sets the same value again. What is seen, what is read out and what a form sends are the same at every moment.
- Without `value` it keeps its own. A press, a flick or a key right before Save is in what is sent. `onValueCommit` once per gesture.
- `null`, `NaN`, empty, 0, negative, huge, `max < min`, `min = max`, a value outside, a step that does not divide.
**Data**
- None, one, a thousand. Two that are equal; keys and ids never made from a user's text. Options that come late, are emptied and filled, change order or language while it is open or held. A very long word, a very long line, an emoji, Arabic and Hebrew, digits of other scripts; one text of two pieces (`{n} guests`: `joined`).
- Numbers and dates by `Intl` and the page's `locale`; a week that starts on another day; another time zone on the server than in the browser; midnight, a day of 23 hours, 29 February, the turn of the year.
**In a form**
- `name`, `required`, `disabled` (also from a Field or fieldset around it), `form`'s reset (which is no change by the user: no callback, no motion), the Field's label, hint, error and ids; FormData has one entry of that name; Enter in a field that is not the form's own does not send the form; a press on a button in it does not send it (`type="button"`); browser autofill.
**Pointer and finger**
- A press that becomes a scroll or leaves the element is no press. Drag past the edge, let go outside the window, a second finger, `pointercancel`, Escape in the middle, `disabled` or new data in the middle. The click after `pointerup` that lands on what is now there (`ownsTap`, `keepsTap`). Double click. A drag does not move the Sheet, the Carousel or the page around it (`data-drawer-no-drag`, `data-carousel-no-drag`), and a scroll that begins on it still scrolls. Pen and finger are not the mouse. Nothing is reachable by hover alone. Targets 24 px, 44 for the main ones on a phone.
**Keyboard and screen reader**
- The whole job without a pointer; one tab stop for a row of controls (`useRoving`); arrows turned round in right to left, unless it runs left to right by nature (then `dir="ltr"` on its row); Home, End, letters where a list has them; `isComposing` before Enter and Escape. Focus is never lost: after closing, removing, folding, disabling, sending. Focus is seen with the keys and not after a press. Escape closes only the uppermost thing (`openedOver`).
- A role, a name and a state for all; nothing said twice; what changes by itself is said once, politely; colour or motion is never the only sign.
**Open and close**
- Fast twice; closing while opening turns round from where it is; the trigger goes away while it is open; at every edge of a small screen, with the phone's keyboard out (`--keyboard-inset`); in a Dialog in a Sheet; a dialog opened out of it (`Going`, `useHoldsFocus`); navigation away while it is open; `defaultOpen`; from a button of the user's own (`asChild`, also disabled, also a link, also `react.lazy`: `onlyChild`).
**Where it stands**
- In a flex row, a grid cell, a column, a table cell, a Panel, a Card, a Dialog, a Sheet, an Accordion item, a box that scrolls; `w-full`, `w-60`, `max-w-…`, `flex-1`, `h-…` of the user's; no width at all; 320 px; a window 320 px tall; text at 200%. It never makes the page wider. Words are cut or wrap, never torn into letters and never laid over each other.
- What scrolls has the kit's bar (`GlassScrollBar`, `NO_BARS`), is no tab stop by accident, and does not chain the wheel to the page behind while something is open over it.
- `sr-only fixed!`. An `absolute` child far down makes a scroll box longer.
**Glass and theme**
- Light, dark, a dark card on a light page, glass on a picture, a theme switched while it is open; words 4.5:1 and marks 3:1 on the ground they really lie on; no `dark:` for words on a panel (`data-glass-tone`). No half-clear ground around a glass host. Under a user's trigger the surface really shows with WebGL2 (`GlassPopupPoint`). No WebGL2 and a lost context: it still looks finished. Forced colours: what is chosen and focused is seen.
- What moves a host tells its glass (`engine.drive`, `followGlass`, `slack`): glass and content never part, not for one frame.
**Motion**
- Interrupted at any moment it goes on from what is seen. Reduced motion: opacity only, nothing travels, nothing loops. A hidden tab and one off screen do no work. No loop without an end; no timer left after it is gone.
**React and the server**
- StrictMode without a warning; mounted and unmounted twenty times without a leak (listeners, observers, timers, object URLs, animation frames, contexts); unmounted in the middle of a drag or a promise. The server's HTML and the browser's first render are the same (no clock, zone, storage, `matchMedia`, random numbers while rendering); useful without a script where it can be. An effect that runs after every render sets a state only when it is another. No `dynamic import()`. A `ref`, `style`, `id`, `className`, `data-*` and `aria-*` of the user's arrive, and handlers of theirs run beside ours.
- Two of the same on one page. A promise that fails, one that never ends, one that ends after the page has gone.

## 5. Checks (all of them; numbers go into the handoff)
From the repo's root, `main` = your checkout:
1. `node .work/tools/check.cjs main <slug>` → `CHECK PASS` (reads your handoff for name, file and props table).
2. `node .work/tools/consistent.cjs main <file part>` → `CONSISTENT`.
3. `npx tsc --noEmit` → only the 2 known errors of `dialog-lab.tsx`. `.work/tools/hooks.sh main` → `HOOKS PASS`.
4. `node .work/tools/shoot.cjs main <demos>` → `ALL PASS`; open every picture and look at it. Then `eye.cjs` beside the original's nearest demo, light and dark.
5. **`node .work/tools/edges.cjs main <slug>` → `ALL PASS`**: your scene `Basic` (and `Many`, `Empty`, `Long`) by machine in nine places, eight looks, with glass, server against browser, coming and going, reduced motion.
6. **`node .work/tools/scenes.cjs main <slug>` → `ALL PASS`**: your own test, which stays in the repository and runs at every later check. A test proves something only once it has failed: break the code once for each important case and see it fail.

`.work/new/<slug>.tsx`: scenes, each a named export without props, written as a user would who has read only the docs page. Always `Basic` (in its simplest use, controlled by nobody), and where they make sense `Many`, `Empty`, `Long`, `InForm`, `Refusing`, `Late`, `Rtl`, `Own` (own sizes and classes) and whatever your component can do wrong. A scene hands facts to the test on `window`.
`.work/new/<slug>.cjs`: `module.exports = async ({ open, ok, settle }) => { const p = await open('<slug>/Basic', { nogl: true }); …; ok('what must be true', value, 'what it was'); await p.done() }`. `open` takes `in` (`Flex`, `Dialog`, `Sheet`, …), `theme`, `dir`, `lang`, `width`, `height`, `touch`, `reduced`, `nogl`, `forced`, `zone`. `nogl: true` is many times faster: glass only where the glass is the question. At least: mouse, finger, every key, a parent that refuses and one that is late, form with reset, disabled, interrupted motion sampled over time, focus return, Escape in a Dialog. Under two minutes.

## 6. The handoff: `.work/new/<slug>.md`
Read by `join.cjs`, so exactly this shape. The blocks are what will stand in the shared files; open the page `progress-circle` in `content.ts` for shape and tone.

~~~md
---
slug: gauge
title: Gauge
name: GlassGauge
file: glass-gauge.tsx
kind: lists
after: stat
sdk: Meter          (the UI SDK component it stands on, or none)
---
## decided
What it does that no other does; the table piece → part; what was left open and how you decided.
## page
```ts
{ slug: 'gauge', group: 'components', … },
```
## item
```ts
{ name: 'gauge', title: 'GlassGauge', description: 'Verb: …', entries: [liquid('glass-gauge.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'gauge', text: 'Gauge …' },
```
## task
One sentence a person would say to a coding agent (prompts.ts).
## also
other names|people use|for it
## skill
| Verb | the need | `GlassGauge` | `gauge` |
## imports
| `GlassGauge` | `glass-gauge` | main props and parts |
## agents
- `glass-gauge.tsx` (verb): what it is built on, the numbers not to re-tune, what must stay and why.
## index
export { GlassGauge, type GlassGaugeProps } from './glass-gauge'
## shared
none (or file, from → to, why)
## edges
One line for each block of section 4.
## results
The numbers of section 5, what was not tried, where you are unsure. Safari, Firefox, a real phone and a screen reader cannot be tried here: say it, claim nothing.
~~~
`verb`: one word that no other component has (`grep "verb: '" src/docs/content.ts`). `kind` is an id of `src/docs/kinds.ts`, `after` the slug it stands behind.

## 7. After "ready"
Two judges who did not build it score it by `JUDGE.md` (95 each, or it comes back with the exact repair), and a hunter uses the whole group as people do. Faults come to your thread as A (must be fixed) or B. You repair on your branch, add the case to your `.cjs` first (it must fail before the repair), and say what other components of yours had the same. Then the lead joins the group into `consistency`, runs all standing tests, and it goes online.

## What the judges found in group 1: look for it in yours
- An error state on a light `GlassPanel` with WebGL2 on: `text-inherit!` beat the red, so a refused field looked chosen. Give the pair for `data-glass-tone` light and dark, and measure the colour.
- `className="w-full"` or a wide one: the whole of what looks like the control has to work, and the focus ring goes round all of it.
- What grows under the mouse must not widen the page: `scrollWidth` at 500 and 320 px, on the first and on the last one.
- A number that does not fit is cut at its end or made smaller, never at both ends and never so that two values look alike.
- What fills in several pieces fills as one length: no piece shows colour before the one ahead of it is full.
- A badge at the smallest size must not hide what it stands on.
- The page: no `default: '-'` (leave it out), the UI SDK note where a part of it is used, real numbers under `results`.
- An `icon` or child written in render is a new element every time. Never put a layout in a part made for a word or an icon (`GlassSwap`, also inside `GlassSoftButton` and `GlassButton`): test with a parent that renders again, and measure that nothing moved.
- A parent that answers 80 ms late, for every way to change the value: a drag, a press, five quick keys, and what is committed. `useAnswers` in `glass-parts.tsx`.
- Data that comes and goes while something is moving, grown or open: it goes on afterwards, and what was typed or focused stays.
- Whoever hides, measures or grows by a transform does not measure itself with it (`scrollWidth` counts transforms).
- Text measured in one weight and shown in another is cut by a hair: "20…".
- What goes away also fades with reduced motion and without WebGL2.
- A Dialog, Popover or Menu opened out of your component lies inside it in the page (top layer, no portal): its keys, drags and presses reach your handlers. Compare layers, `el.closest('[popover],dialog')`, as `glass-sortable.ts` does, wherever you listen on a container for keys or drags. Test with a GlassDialog and a GlassPopover inside.
- Room that is measured once is wrong as soon as only the place changes: a side panel that opens beside it, a slide of a Carousel.
- **One props table a page**, as all 120 pages have it: what belongs to a second component stands in the same table as `GlassDockItem label`, what a hook takes as `useThing({ option })`. No heading "GlassDockItem" with a table of its own. `node .work/tools/one-table.cjs .work/new/<slug>.md` puts them together; `node .work/tools/props.cjs <tree>` holds the joined page against the code.
- `group-has-[…]/glass` and `in-[…]` look at every pane around, also the Dialog or Panel you stand in. Give your root a group of its own name.
- `inert:` is also true behind an open dialog.

## Who judges, from group 2 on
1. A component is ready: the builder pushes, and tells **both judge threads of its branch** (slug, branch, commit). Not the lead.
2. Each judge follows `.work/new/judged/README.md` in a worktree of its own at that branch, writes what it found to `.work/new/judged/<slug>-<judge>.md` on its **own** branch `new100/<judge>`, pushes, and tells the builder in one short message: points, how many A, where the file is.
3. The builder repairs (each A with a case that fails before), goes on with the next component meanwhile, and tells both judges again. The second time a judge tries the old faults, reads the diff and looks afresh.
4. **Passed:** 95 or more from both judges, no A open, and nothing but B repairs since. The builder then tells the lead: slug, both scores, commit. Only then.
5. Five messages about one component without a pass: tell the lead.
