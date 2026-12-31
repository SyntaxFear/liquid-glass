# Round 54: cases that failed before the repairs

`words` stands here (`DIR=.work/new/round54 PROD=1 node .work/tools/scenes.cjs main words`): words that scroll in a Dialog, Sheet, Popover or Popconfirm are read with the keys, and the first focus stays on a button.

The others stand with the hunters (`.work/out/hunt/r54-<n>/`), run from the repo's root (`WAIT=60000` on a slow machine):

- `r54-1/r.sh sky ed3` (Code Editor under a phone's keyboard), `r54-1/r.sh sheet sheet`
- `r54-3/run.sh small a1`, `small small2`, `form x` (Form)
- `r54-7/run.sh again again` (Virtual List; its "page error … offline" lines are the test's own), `cross cross` (Input)
- `r54-8/run.sh s a` (drawings under glass), `ONLY=w r54-8/run.sh d` (Wheel Picker)
- `r54-2/r.sh german german` (Address Input), `r54-4/run.sh sw` (App Switcher), `r54-5/run.sh build b` then `b` (Cascader)
