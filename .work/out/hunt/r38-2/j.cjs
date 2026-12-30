const h=require('./h.cjs');const fs=require('fs');h.run(['i'],async({open,ok})=>{const f=[],names=[]
 for(const theme of [process.env.T])for(const how of ['variant','variant+dir','tint','mat']){const p=await open('i/D',{width:560,height:120,timeout:60000,theme});await h.rest(p,3000);const set=(o)=>p.evaluate(o=>window.set(o),o)
  if(how!='tint'){await set({variant:'soft'});await p.waitForTimeout(1200)}
  if(how=='variant+dir'){await h.lang(p,'ar','rtl');await p.waitForTimeout(1200)}
  await set(how=='tint'?{material:'tinted',tint:'#0088ff'}:how=='mat'?{variant:'glass',material:'tinted',tint:'#0088ff'}:{variant:'glass'});if(how=='variant+dir')await h.lang(p,'en','ltr')
  await p.waitForTimeout(3000);await h.rest(p,3000);const r=`tmp/j${f.length}.png`;await p.screenshot({path:r});f.push(r);names.push(theme+' '+how+' '+JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('button')].slice(0,2).map(b=>[b.className.slice(0,60),[...b.attributes].filter(a=>/data-/.test(a.name)).map(a=>a.name+'='+a.value).join(' '),[...b.querySelectorAll('canvas')].map(c=>c.width+'x'+c.height+' '+getComputedStyle(c).opacity+getComputedStyle(c).display).join()]))));await p.done()}
 console.log(names.join('\n'));require('child_process').execFileSync('python3',['-c',`
from PIL import Image
import sys
im=[Image.open(x).convert('RGB') for x in sys.argv[1:]]
c=Image.new('RGB',(1128,128*((len(im)+1)//2)),(255,0,255))
for i,a in enumerate(im): c.paste(a,((i%2)*568,(i//2)*128))
c.save('tmp/v.png')`,...f])})
