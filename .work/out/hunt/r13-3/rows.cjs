// a dialog in a row, whose answer takes the row away: where does the focus go
const fs=require('fs')
module.exports=async({open})=>{for(const k of [0,1]){
 const p=await open('Gone',{nogl:true,theme:'light',width:900,height:500});const w=(n)=>p.waitForTimeout(n)
 for(const n of ['dialog','sheet','popconfirm','alert']){await p.getByRole('button',{name:n+' 1'}).click();await w(1000);await p.getByRole('button',{name:'Delete'}).last().click();await w(1500);console.log(n,await p.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect();return a.tagName+' '+a.textContent.slice(0,20)+' '+Math.round(r.width)+'x'+Math.round(r.height)+' visible '+a.matches(':focus-visible')}));if(!k)await p.screenshot({path:`gone-${n}${process.env.PATCH?'-fix':''}.png`,clip:{x:0,y:0,width:900,height:160}});await p.evaluate(()=>document.activeElement.blur())}
 await p.context().close()}}
