# page-header at a5b62c07, judge-figures: 98, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 13 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 5 / 5 |

## B
1. glass-page-header.tsx:205-207: at 320 px with two buttons of words, which the page allows, the bar shows a stump of the name ("S…"). Repair, tried, its scenes ALL PASS with it: `@container/name` on the inert box, and `{sticky && title}` -> `{sticky && <span className="@max-[3rem]/name:hidden">{title}</span>}`. With a case.

## Ran
Its scenes, edges, shoot and `kit-bars`: ALL PASS; demos looked at in light, dark, phone and no WebGL. The code and the Shared commit 86e1f8a7 read whole: it adds a scroll margin and two properties to the bars and nothing that is seen. Its bars were tried by `kit-bars` alone; the kit's older tests for them I did not run.
My own: a menu opened out of the bar while scrolled (closes, the focus back, the page stays); Tab on to what is behind the bar (the page goes to it and it is seen); another, very long name while scrolled; 320 px both ways; the bar over three strong colours, light and dark.
Three buttons with words make the page 413 px wide at 320: the page says one or two, so no point off.

## Not seen
Safari, Firefox, a real phone, a screen reader.
