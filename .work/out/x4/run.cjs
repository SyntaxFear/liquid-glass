// node run.cjs <tree> <script>: the lab, with my own demos too (demos/*.tsx, id "my-…")
const fs=require('fs'),path=require('path'),w=fs.writeFileSync,W='/home/user/liquid-glass/.work'
fs.writeFileSync=(f,d,...a)=>{ if(/\.lab\/\d+\/main\.tsx$/.test(f)){const rel=path.relative(path.dirname(f),__dirname+'/demos'); d=d.replace(/const demos = (import\.meta\.glob[^\n]*)/,(m,g)=>`const demos: any = {...${g}, ...Object.fromEntries(Object.entries(import.meta.glob('${rel}/*.tsx')).map(([k,v])=>['../../src/docs/demos/'+k.split('/').pop(),v]))}`)}
 if(/\.lab\/\d+\/lab\.css$/.test(f)) d+=`@source '${path.relative(path.dirname(f),__dirname+'/demos')}';\n`
 if(process.env.PATCH&&/vite\.config\.ts$/.test(f)) d=d.replace('plugins: [',`plugins: [{name:'try',enforce:'pre',transform(c:string,id:string){for(const [n,a,b] of ${JSON.stringify(require(path.resolve(process.env.PATCH)))}) if(id.split('?')[0].endsWith('/'+n)){if(!c.includes(a)) throw new Error('no match '+n+a); c=c.replace(a,()=>b)} return c}},`)
 return w(f,d,...a)}
require(W+'/tools/lib.cjs').run(process.argv[2],require(path.resolve(process.argv[3])),{engine:process.argv[4]||'chromium'})
