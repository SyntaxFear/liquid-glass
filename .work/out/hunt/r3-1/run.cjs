// node run.cjs <script> [engine]: try.cjs on main, with my demos beside the kit's
const fs=require('fs'),path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const w=fs.writeFileSync
fs.writeFileSync=(f,d,...a)=>{ if(/\.lab\/\d+\/main\.tsx$/.test(f)) d=d.replace(/import\.meta\.glob<([^]*?)>\('\.\.\/\.\.\/src\/docs\/demos\/\*\.tsx'\)/,"{...import.meta.glob<any>('../../src/docs/demos/*.tsx'), ...Object.fromEntries(Object.entries(import.meta.glob<any>('../../.work/out/hunt/r3-1/demos/*.tsx')).map(([k,v])=>[k.replace('../../.work/out/hunt/r3-1/demos/','../../src/docs/demos/'),v]))}"); if(/lab\.css$/.test(f)) d+="@source '../../.work/out/hunt/r3-1/demos';\n"; return w(f,d,...a)}
L.run('main', require(path.resolve(process.argv[2])), {engine:process.argv[3]||'chromium'})
