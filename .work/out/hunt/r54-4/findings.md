# r54-4
Apps: gym.tsx (a gym), claim.tsx (an insurer's claims desk), gate.tsx (an airport's gate), pod.tsx (a podcast's back office). `[PHONE=1|KEYS=1] [PART=2] PROD=1 ./w.sh <app> <sheet> <columns> <width> <prefix>` (gym g, claim c, gate k, pod p, then m, p or k); `./g.sh <app> light|dark` in glass.
## B1 app-switcher: a name of one word with more than ten letters is torn without a hyphen at every width: "Presentatio/ns", "Merchandis/e", "Marketplac/e"
glass-app-switcher.tsx: a cell is 84 px, 76 for the name. patches.cjs (3 places). sw.tsx/.cjs: 2 fail now, pass with it.
## No A
## Seen, left
- number-keypad: turned `disabled` by the last digit, with a finger the focus stays on the dialog and not on the key again (mouse and keys get it back).
- follow-button: a `pressed` of yours that is only set once the server has answered: UI SDK warns in development (gym and pod, PART=2 without PROD). Its advice is right.
- pdf-viewer: with its search open, a new document opens at its first match and not at its top; in a pane under about 190 px its bar is cut at the sides.
- json-viewer: another record of the same height keeps the scroll place of the one before.
- wheel-picker: two `w-full` wheels fill a phone's sheet, which then scrolls only from beside them.
