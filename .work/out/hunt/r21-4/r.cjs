// node r.cjs <script>: try.cjs, with the scenes beside it as `scene-<name>`
const fs=require('fs'),path=require('path'),cp=require('child_process');const lib=require('../../../tools/lib.cjs')
const run=cp.execSync
cp.execSync=(c,o)=>{const lab=/\.lab\/\d+/.exec(c)?.[0];if(lab){const d=path.join(o.cwd,lab);fs.copyFileSync(__dirname+'/scenes.tsx',d+'/scenes.tsx');let m=fs.readFileSync(d+'/main.tsx','utf8');m=`import { scenes } from './scenes'\n`+m.replace("ids.map((d) =>","ids.map((d) => d.startsWith('scene-') ? Promise.resolve({ default: scenes[d.slice(6)] }) :");fs.writeFileSync(d+'/main.tsx',m)}return run(c,o)}
lib.run('main',require(path.resolve(process.argv[2])),{engine:process.argv[3]})
