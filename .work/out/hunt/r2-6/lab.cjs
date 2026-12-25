// lab.cjs <script.cjs>: scenes.tsx beside this, built with the kit's own lib; open('scene:name') or a demo id
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), path = require('path')
const wf = fs.writeFileSync
fs.writeFileSync = (f, s, ...r) => { if (String(f).endsWith('/main.tsx') && String(f).includes('/.lab/')) s = s.replace("const q =", "const scenes = import.meta.glob<any>('../../.work/out/hunt/r2-6/scenes.tsx')\nconst q =").replace('demos[`', "d.startsWith('scene:') ? scenes['../../.work/out/hunt/r2-6/scenes.tsx']().then((m: any) => ({ default: m[d.slice(6)] })) : demos[`"); if (String(f).endsWith('lab.css')) s += "@source '../../.work/out/hunt/r2-6';\n"; return wf(f, s, ...r) }
L.run('main', require(path.resolve(process.argv[2])))
