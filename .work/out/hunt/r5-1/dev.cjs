const fs=require('fs'),cp=require('child_process'),lib=require('./lib.cjs'),e=cp.execSync
cp.execSync=(c,o)=>e(c.includes('vite build')?c+' --mode development':c,{...o,env:{...process.env,NODE_ENV:'development'}})
lib.run(process.argv[2],async({open,ok})=>{for(const o of [{},{phone:true}]){const p=await open('mx',{nogl:true,...o});const ids=await p.evaluate(()=>window.ids);console.log('dev',await p.evaluate(()=>!!document.querySelector('#root')),ids.length)
for(const [c,k] of [['block',''],['rowText',''],['block','w-60'],['colTop','max-w-60 flex-1']]){await p.evaluate(([c,k,ids])=>window.show({c,k,ids}),[c,k,ids]);await p.waitForTimeout(3500)}
for(const pop of ['Dialog','Sheet','Popover','HoverCard'])for(const k of ['','w-[40rem]']){await p.evaluate(s=>window.show({...s,ids:[]}),{pop,k});await p.waitForTimeout(700)}await p.context().close()}})
