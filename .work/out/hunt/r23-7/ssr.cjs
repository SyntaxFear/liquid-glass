process.env.DIR='/home/user/liquid-glass/.work/out/hunt/r23-7'
const S=require('/home/user/liquid-glass/.work/tools/scenes.cjs'),fs=require('fs')
const names=[...fs.readFileSync(process.env.DIR+'/demos.tsx','utf8').matchAll(/default as (\w+)/g)].map(m=>m[1])
S.run('main',['demos'],async({open,ok,html})=>{
  for(const n of names){const d='demos/'+n
    ok('server '+n,!html[d].startsWith('ERROR'),html[d].slice(0,300))
    const p=await open(d,{ssr:true,nogl:true,wait:500,lang:'de',zone:'America/Los_Angeles'})
    const e=await p.evaluate(()=>window.errs); ok('hydrates '+n,!e.length,e.join('|').slice(0,300)); await p.done()}
},{ssr:true})
