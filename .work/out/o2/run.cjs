// node run.cjs <script> [engine]: try.cjs on main, with my demos beside the kit's
const fs=require('fs'),path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const w=fs.writeFileSync, R=process.argv[2]==='main'?'../../.work/out/o2/demos':'../../../../out/o2/demos'
fs.writeFileSync=(f,d,...a)=>{ if(/\.lab\/\d+\/main\.tsx$/.test(f)) d=d.replace(/import\.meta\.glob<([^]*?)>\('\.\.\/\.\.\/src\/docs\/demos\/\*\.tsx'\)/,"{...import.meta.glob<any>('../../src/docs/demos/*.tsx'), ...Object.fromEntries(Object.entries(import.meta.glob<any>('"+R+"/*.tsx')).map(([k,v])=>[k.replace('"+R+"/','../../src/docs/demos/'),v]))}"); if(/lab\.css$/.test(f)) d+="@source '"+R+"';\n"; return w(f,d,...a)}
L.run(process.argv[2], require(path.resolve(process.argv[3])), {engine:process.argv[4]||'chromium'})
