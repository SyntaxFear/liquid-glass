// node run.cjs <tree> <script> [engine]: try.cjs with my demos beside the kit's
const fs=require('fs'),path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const t=process.argv[2],w=fs.writeFileSync,D=path.join(__dirname,'demos')
fs.writeFileSync=(f,d,...a)=>{ if(/\.lab\/\d+\/main\.tsx$/.test(f)){const r=path.relative(path.dirname(f),D);d=d.replace(/import\.meta\.glob<([^]*?)>\('\.\.\/\.\.\/src\/docs\/demos\/\*\.tsx'\)/,`{...import.meta.glob<any>('../../src/docs/demos/*.tsx'), ...Object.fromEntries(Object.entries(import.meta.glob<any>('${r}/*.tsx')).map(([k,v])=>['../../src/docs/demos/'+k.split('/').pop(),v]))}`)} if(/lab\.css$/.test(f)) d+=`@source '${path.relative(path.dirname(f),D)}';\n`; return w(f,d,...a)}
L.run(t, require(path.resolve(process.argv[3])), {engine:process.argv[4]||'chromium'})
