# Round 49: cases that failed before the repairs

They stand with the hunters (`.work/out/hunt/r49-<n>/`), each with its own way to run it (from the repo's root, `WAIT=60000` on a slow machine):

- A finger whose target goes while it is down, in a sheet, dialog or popover: `r49-4/run.sh busy`, `swap`, `rapid`; `r49-6/r.sh cp cp`, `cp cp2`; `r49-7/run.sh clock`, `down`, `ask`, `call` (first `PROD=1 node runner.cjs build prod` there); `DIR=.work/out/hunt/r49-8 PROD=1 node .work/tools/scenes.cjs main q`. One repair for all: glass-parts.tsx, "A finger whose target goes".
- A context menu round what is carried off: `sm`, `tr`, `tm`, `kd` in r49-8, the same way; the round buttons and Back to Top: `P=2 … b`, `P=3 … b` (`Box` fails: the docs say `bottom-4`).
- `r49-1/r.sh c hold` (Hold Button), `CATCH=1 r49-2/run.sh ms` (Map), `r49-3/run.sh t2` (cart), `HOW=sides:Page r49-3/run.sh v3` (360 Viewer), `T=b1 PROD=1 DIR=.work/out/hunt/r49-5 node .work/tools/scenes.cjs main phone` (Icon Picker), `r49-6/r.sh g pn` (PDF Viewer).
