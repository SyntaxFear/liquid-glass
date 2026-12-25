// [TREE=main] node lab.cjs <script.cjs> [engine]
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path')
const T = process.env.TREE || 'd4', rel = (T === 'main' ? '../../.work/out' : '../../../../out') + '/d4'
const wf = fs.writeFileSync
fs.writeFileSync = (f, s, ...r) => { if (String(f).endsWith('/main.tsx') && String(f).includes('/.lab/')) s = s.replace("const q =", `const scenes = import.meta.glob<any>('${rel}/scenes*.tsx')\nconst q =`).replace('demos[`', `d.startsWith('s:') ? scenes['${rel}/scenes' + d.split(':')[1] + '.tsx']().then((m: any) => ({ default: m[d.split(':')[2]] })) : demos[\``); if (String(f).endsWith('lab.css')) s += `@source '${rel}';\n`; return wf(f, s, ...r) }
L.run(T, require(path.resolve(process.argv[2])), { engine: process.argv[3] })
