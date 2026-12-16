# Round 7, collected
## R7-5 menus, panes, touch (hunt/r7-5): done by the lead
- R7-5.1 [A,T, original too] Switch: a finger that scrolls the page from it flips it: touch-none -> touch-pan-y. R7-5.2 [B,2,T, NEW] item kept open by preventDefault + async: busy: selects. R7-5.3 [B,T] Reaction Bar touch-pan-y.
## R7-2 three more whole apps (hunt/r7-2; patches.cjs, `[PATCH=1] [TREE=before] ./run.sh <script>.cjs`) -> v7
- R7-2.1 [A,T, old, original by reading] error pill keeps its first message ("This is needed" after it became "Ten digits"), or never shows with `match={undefined-ish}`/match + children mounted: glass-input effect on [carrier]. Docs: match alone shows while invalid={false}; react-hook-form snippet.
- R7-2.2 [A,T, old] GlassPromptModel: menu stays open after choosing, next press is lost: closeOnSelect :776.
- R7-2.3 [B,3,T] kit parts in GlassProse styled as prose: not-prose on Timeline, Stepper, Trace, TraceSources, Breadcrumb, Attachment Group.
- R7-2.4 [B,2,T] Checkbox, Switch in a table cell 3 px high: align-middle. R7-2.5 [B,T] Phone Input value null throws: `?? ''` (Prompt Input too); docs "text is '', a list is []". R7-2.6 [B,T] SidebarInset relative.
## R7-3 other people's projects (hunt/r7-3; fix.diff) -> n7
- R7-3.1 [A dev,T, original too] the shadcn CLI rewrites our files (asChild -> render, MIT notices stripped) in base-* styles, its default: registry:component -> registry:file in scripts/ai-files.ts.
- R7-3.2 [A dev,T, original too] next build fails: regex flag /s in dom-snapshot.ts:743,749 (target ES2017).
- R7-3.3 [A,T, original too] dark by the system (Tailwind's default): Checkbox, Radio, Slider, Progress, Stepper, Switch, Knob ... stay light: themeOf.
- R7-3.4 [A dev,T] Date Picker, Range, Date Reel stop next build (Cache Components): docs line <Suspense>.
- .5 [B,3,T] older/stricter TypeScript, ESLint: header eslint-disable + ts-nocheck from the registry. .6 -E for the exact version. .7 Tailwind 4.1. .8 CSP docs. .9 canvas max-width reset (T). .10 CSS outside a layer, .11 Preflight: docs.
## R7-1 review of round 6's code (hunt/r7-1; fix.diff): done by the lead
- R7-1.1 [A dev,T, NEW] Breadcrumb plain w-fit/max-w-full: a long last name runs out. R7-1.2 [A,T, original too] Switch: after a finger's slide the next press is swallowed. R7-1.3 [B,T, NEW] Phone Input empty after a very late answer.
- R6-9.6 [A,T, old] a fast answer in Message is there but not seen for seconds: useArriving (glass-message) -> m7 (by the chat hunter)
## R7-7 the real site (hunt/r7-7; place.cjs, skip.cjs, tab.cjs): done by the lead
- R7-7.1 [A site,T, old] Back to All components lands elsewhere (tiles empty and shorter). R7-7.2 [A site,T, original too] Skip to content skips nothing (130 Tabs). R7-7.3 [B,T] Code tab stays chosen on the next page.
## R7-4 long life and hard places (hunt/r7-4; fix.diff, lostmenu.cjs): done by the lead
- R7-4.1 [A,T, original too] after the page lost its WebGL context once (16 canvases of one's own), a list never opened before opens unseen: glass-popup setPanel. R7-4.2 [B,T, original too] controls stay blurred after a zoom: runtime.ts resize.
## R7-6 one kit, before/after (hunt/r7-6): NO A. Done by the lead
- R7-6.1 [B,2-3,T, original too] dark: controls in a GlassCard lie on the page's colour (Progress frame, Knob, Checkbox): --glass-surface on the plain frosted card.
- DECIDED by the owner: GlassSelect stays 48 px (default). LEFT, do not report again.
