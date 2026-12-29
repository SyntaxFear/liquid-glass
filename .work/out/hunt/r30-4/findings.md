# r30-4 findings
1. story-viewer (candidate A): dialog opened from `actions` by the page's own state: stories run on behind it, the viewer shuts and takes the dialog. sto.cjs, patches.cjs 1-3.
2. onboarding-checklist (B, rest of round 29's repair): GlassDialog `alert` in a step, still open when its step gets done, vanishes with the step; not closed by code = page inert. al.cjs, patches.cjs 4.
3. map (B): in real glass, in a popover or dialog, the card of a pressed place shows the page under the popup, not the map it lies on (the zoom buttons beside it are right: `backdrop="[data-glass-map]"`). mp.cjs, patches.cjs 5-8.
