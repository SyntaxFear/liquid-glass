# download-button at 250e9a45, judge-figures: 98, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 8 / 10 | 15 / 15 | 5 / 5 |

## B
1. glass-download-button.tsx, before `const button = useRefusal(…)`: given another `href` or `filename` it goes on saying Downloaded (or Try again) of a file that was never fetched, and nothing but a `key` puts it right. Repair, tried, its scenes ALL PASS with it: keep `const file = `${href} ${filename}`` in state; when it is another, and it says success or failed, `setSaid('idle')`. With a case.

## Ran
Its scenes, edges and shoot at 250e9a45: ALL PASS; its demos looked at in light, dark, phone and no WebGL. The code read whole. Beside Button and Soft Button in three sizes, both looks, light and dark: the same heights and light. My own: stopped and begun again (two runs, one stop, done once, no error); another file after the first.

## Not seen
Safari, Firefox, a real phone, a screen reader.
