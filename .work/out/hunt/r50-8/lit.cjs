const F=require('./finger.cjs'),lib=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,ok,settle})=>{for(const s of (process.env.S||'Dia').split(',')){const p=await open('lit/'+s,{touch:true,width:390,height:760,wait:9000,theme:process.env.THEME||'light'}),f=await F(p)
const a=await f.at(p.locator('[data-k]'));await p.addStyleTag({content:'[data-k]{opacity:0!important}'});await settle(p,1500);
const shot=async n=>(await p.screenshot({path:`${__dirname}/lit-${s}-${n}.png`,timeout:60000}));
await shot('a');await f.hold(...a,400,3500);await shot('b');console.log(s,await p.evaluate(()=>JSON.stringify([said,downs,!!document.querySelector('[data-k]')])));await f.tap(4,400,10).catch(()=>{});await p.done()}}
