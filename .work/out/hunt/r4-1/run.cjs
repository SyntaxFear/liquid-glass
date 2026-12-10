// node run.cjs <script> [engine]: try.cjs on main, with my demos beside the kit's
const fs=require('fs'),path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const T=process.env.TREE||'main', R=T==='main'?'../../.work/out/hunt/r4-1/':'../../../../out/hunt/r4-1/'
const w=fs.writeFileSync
fs.writeFileSync=(f,d,...a)=>{ if(/\.lab\/\d+\/main\.tsx$/.test(f)) d=d.replace(/import\.meta\.glob<([^]*?)>\('\.\.\/\.\.\/src\/docs\/demos\/\*\.tsx'\)/,"{...import.meta.glob<any>('../../src/docs/demos/"+(process.env.DEMO||"*")+".tsx'), ...Object.fromEntries(Object.entries(import.meta.glob<any>('"+R+"demos/"+(process.env.DEMO||'*')+".tsx')).map(([k,v])=>[k.replace('"+R+"demos/','../../src/docs/demos/'),v]))}"); if(/lab\.css$/.test(f)) d+="@source '"+R+"demos';\n"; return w(f,d,...a)}
L.run(process.env.TREE||"main", require(path.resolve(process.argv[2])), {engine:process.argv[3]||'chromium'})
