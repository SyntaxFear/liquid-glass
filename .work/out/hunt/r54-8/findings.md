# Round 54, hunter 8
A1 dom-snapshot.ts:225 drawSvg: a gradient whose `stopColor` is a CSS variable, a class or `currentColor` inherited from the page is black under glass (shadcn/ui's area chart, Recharts: `stopColor="var(--color-desktop)"`): the Navbar over an orange chart is grey-black. Show: `run.sh s a` (2 A lines), `APP=Area run.sh gl` (pic/gl-Area.png, repaired gl-Area-p.png).
B1 dom-snapshot.ts:228-234: what an SVG takes from the page that itself takes something else (gradient `href`, `use` in a symbol); an svg placed or given a margin by its own `style` is cut or gone. `run.sh s a` (B lines).
B2 glass-wheel-picker.tsx:533: "05"/"07" typed gives 0; "1" among "1 day", "10 days" gives 10 days. `ONLY=w run.sh d`.
Repairs: patches.cjs. Apps: rent, pod, fest (mouse; KEYS=1; TOUCH=1; HALF=1|2 for pod), nothing more found.
