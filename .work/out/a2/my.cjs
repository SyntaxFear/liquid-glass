// node my.cjs <tree> <script>: try.cjs with ./demos besides
const fs=require('fs'),path=require('path');const w=fs.writeFileSync,[t,f]=process.argv.slice(2)
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),R=path.relative(path.join(L.tree(t),'.lab/1'),__dirname+'/demos')
fs.writeFileSync=(f,d,...a)=>{ if(/main\.tsx$/.test(f)) d=d.replace("const q =",`const mine = import.meta.glob<{ default: React.ComponentType }>('${R}/*.tsx')\nconst q =`).replace("demos[`","(mine[`"+R+"/${d}.tsx`] ?? demos[`").replace(".tsx`]?.()",".tsx`])?.()"); if(/lab\.css$/.test(f)) d+=`@source '${R}';\n`; return w(f,d,...a)}
L.run(t,require(path.resolve(f)))
