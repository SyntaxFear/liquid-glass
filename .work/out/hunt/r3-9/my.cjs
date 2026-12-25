// node my.cjs <tree> <script>: as try.cjs, with the demos of ./demos besides
const fs=require('fs'),path=require('path');const w=fs.writeFileSync
fs.writeFileSync=(f,d,...a)=>{ if(/main\.tsx$/.test(f)) d=d.replace("const q =",`const mine = import.meta.glob<{ default: React.ComponentType }>('../../.work/out/hunt/r3-9/demos/*.tsx')\nconst q =`).replace("demos[`","(mine[`../../.work/out/hunt/r3-9/demos/${d}.tsx`] ?? demos[`").replace(".tsx`]?.()",".tsx`])?.()"); if(/lab\.css$/.test(f)) d+=`@source '../../.work/out/hunt/r3-9/demos';\n`; return w(f,d,...a)}
const [t,f]=process.env.FIX?["main",process.argv[2]]:process.argv.slice(2);require('/home/user/liquid-glass/.work/tools/lib.cjs').run(t,require(path.resolve(f)))
