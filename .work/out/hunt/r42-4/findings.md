# r42-4
## B1 gantt-chart: a click comes at the end of a drag
Who opens a task's details with `onClick` and `active` (the only way there is; the page does not name it) has them opened after every drag too. Event Calendar, Kanban, Tree View swallow that click. glass-gantt-chart.tsx, listen('pointerup'). patches.cjs 1; bits.cjs S=Click (now "after a drag open b", with it nothing).
## B2 docs gantt-chart, treemap: how a press opens a task or goes into a group is not said (`active` + `onActiveChange` + `onClick` on the chart; tried, works by mouse and finger).
## B3 docs shopping-cart: put the new number into `items` at once; with a server answering 1 s later and no number put in, four presses on + end at 4, not 6 (shop2 S=late). Changelog says "however late".
B1 patch now in take() (Escape and a task gone while held too); script last.cjs: 2 FAIL in main, PASS patched
