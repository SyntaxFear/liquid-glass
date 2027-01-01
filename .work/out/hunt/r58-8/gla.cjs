const D=__dirname+'/pic/';const only=(process.env.ONLY||'AL').split('');const fs=require('fs')
module.exports=async({open,ok})=>{
if(only.includes('A')){const p=await open('gla/Ants',{width:400,height:720,wait:4000,quiet:true});await p.screenshot({path:D+`ants${process.env.T_||''}.png`});await p.done()}
if(only.includes('L')){const p=await open('gla/Lock',{width:760,height:640,wait:3000,quiet:true});const s=(n)=>p.screenshot({path:D+`lock${process.env.T_||''}-${n}.png`});const c=(t)=>p.evaluate(t=>[...document.querySelectorAll('button')].find(b=>b.textContent===t).click(),t)
await s(1);await c('toggle');await p.waitForTimeout(2500);await s(2);await c('toggle');await p.waitForTimeout(2500);await s(3);await c('styled');await p.waitForTimeout(500);await c('toggle');await p.waitForTimeout(1500);await c('n0');await p.waitForTimeout(1500);console.log(await p.evaluate(()=>document.querySelector('[data-phone]').getAttribute('style')));await c('toast');await p.waitForTimeout(2000);await s(4);
await c('toggle');await p.waitForTimeout(150);await c('toggle');await p.waitForTimeout(2500);await s(5);await p.done()}}
