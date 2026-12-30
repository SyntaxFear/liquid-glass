const h=require('./h.cjs');const fs=require('fs');h.run(['i'],async({open,ok})=>{const p=await open('i/D',{width:560,height:200,timeout:60000});await h.rest(p,4000);const f=[];const shot=async(n)=>{await h.rest(p,3500);const r=`tmp/i${f.length}.png`;await p.screenshot({path:r});f.push(r)}
 const set=(o)=>p.evaluate(o=>window.set(o),o)
 await p.locator('button').first().click();await p.mouse.move(5,190);await p.waitForTimeout(500);await p.evaluate(()=>window.tell(.42));await p.waitForTimeout(800);await shot()
 await set({size:'lg'});await shot();await set({size:'sm',iconOnly:true});await shot();await set({iconOnly:false,size:'md'});await h.theme(p,'dark');await shot()
 await h.lang(p,'ar','rtl');await shot();await set({variant:'soft'});await shot();await set({variant:'glass',material:'tinted',tint:'#0088ff'});await h.lang(p,'en','ltr');await shot()
 await p.evaluate(()=>{window.tell(1);window.end()});await p.waitForTimeout(700);await shot();await set({label:'Get it',successLabel:'Done and saved here',size:'lg'});await shot();await h.theme(p,'light');await set({material:undefined,tint:undefined});await shot()
 console.log(await p.evaluate(()=>document.body.innerText));await p.done()
 require('child_process').execFileSync('python3',['-c',`
from PIL import Image
import sys
im=[Image.open(x).convert('RGB').crop((0,0,560,110)) for x in sys.argv[1:]]
c=Image.new('RGB',(1128,118*((len(im)+1)//2)),(255,0,255))
for i,a in enumerate(im): c.paste(a,((i%2)*568,(i//2)*118))
c.save('tmp/v.png')`,...f])})
