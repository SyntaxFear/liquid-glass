const fs = require('fs')
const parts = ['Result','Gauge','Calls','Foot','Words','Turn','Candles','Pad','Tree','Feed','Charge','Month','Center','Code']
const frames = ['Form','Bar','Side','Fold','Pop','Slides','Split','Box','Cell','Dlg','Item']
fs.writeFileSync('f.tsx', fs.readFileSync('f.base.tsx','utf8') + frames.flatMap(f => parts.map(p => `export const ${f}_${p} = () => <${f}><${p} /></${f}>`)).join('\n') + '\n')
