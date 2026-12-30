# r38-6
## A1 hotspot: a card that is open from the start (`defaultOpen`, or `open` = true) with `side="left"`/`"right"` lies half out of the window on a phone
Who: a developer who shows the first point open, `side="right"` on his desktop; every visitor on a phone: 390 px, card 192..448, its words are cut off (left: from -87). Pressed open it goes under the point (repaired before). Also when a phone is turned while it is open (844 -> 390).
Why: glass-hotspot.tsx:73 `measure` is the ref of what lies in the card, called before `place` has its element; nothing asks again.
Repair: patches.cjs 1 (measure looks once, and again by a ResizeObserver on the document's element). hot.cjs: 4 fail now (also PROD=1), all pass with it.
## B1 map: in development (StrictMode) only one place has its name under it, each time the page is loaded; and in production after React's Activity has hidden and shown it (Next keeps pages so)
Both, until one zooms by half a step. glass-map.tsx names' useLayoutEffect ([marks, selected]) measured by the second map while that still stands at zoom 0, where all places lie on one point; the marks are then the same and nobody measures again.
Repair: patches.cjs 2, `live.current = map` + `banded.current.zoom = NaN`. act.cjs: 7 fail now (PROD=1: 1), all pass with it.
## B2 word-cloud, flow-diagram: the lens shows the word or step as it was when its `tone` (flow: also `label`, `icon`, `kind`) changes under it, until the glass goes elsewhere
Who: a run of steps whose `active` is the page's own and whose tone goes blue to green as each is done: the step that is read stays in its old colour. (Same root as r38-3's gantt-chart.) Nothing moves, so useMoves does not land and nobody asks for a new picture.
Repair: patches.cjs 3 and 4: the `look` of useMoves names them. st.tsx + st1.cjs: 2 fail now, pass with it.
## A2 every clear glass (met in hotspot; Card, Button …): glass over a picture in a section that fades or slides into sight keeps the picture it took on the way
Who: a developer whose page reveals its sections (a class put on by an IntersectionObserver, `animate-in`, a motion library), as most landing pages do; every visitor. At rest the card and its button show the bare page (white) in place of the picture they lie on, until a hover, a resize or a theme.
Why: the glass is pictured as it mounts, the section at opacity 0; engine.ts hears `transitionend` only of colours after a theme turned, `animationend` never.
come.tsx/come.cjs: Animated, Reveal, Waapi against Still: 3 fail now (4565, 24584, 4556 px).
Repair of A2: patches.cjs 5, 6, 7 (engine.ts: once an ancestor's transition of opacity/transform/…, animation or script animation has ended, the glass in it is looked at again). All pass with it, light; c1.cjs, c2.cjs (word-cloud, flow-diagram, map, hotspot shown in a section that fades in) alike with it. Same anchor as r38-2 and r38-3 in engine.ts; they can stand together. Not type-checked.
