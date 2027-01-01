const {execFileSync}=require('child_process')
module.exports=async({open,ok})=>{for(const how of ['style','theme']){const p=await open('acc/Accent',{width:800,height:600,wait:3000,quiet:true});
const see=async()=>{const f=`${__dirname}/pic/acc-${how}.png`;await p.screenshot({path:f});const pts=await p.evaluate(()=>[...document.querySelectorAll('[data-n]')].map(e=>{const r=e.getBoundingClientRect();return[e.dataset.n,Math.round(r.left+30),Math.round(r.top+24)]}));return JSON.parse(execFileSync('python3',['-c',`import json,sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGB');print(json.dumps({n:i.getpixel((x,y)) for n,x,y in json.loads(sys.argv[2])}))`,f,JSON.stringify(pts)]))}
const a=await see();await p.getByText(how,{exact:true}).click();await p.waitForTimeout(3000);const b=await see();await p.mouse.move(600,300);await p.mouse.wheel(0,40);await p.waitForTimeout(2000);const c=await see()
for(const n of ['box','drawing','chart']){ok(`${how}: ${n} under glass turns green`,b[n][1]>b[n][0],JSON.stringify([a[n],b[n]]));ok(`${how}: ${n}, after a scroll`,c[n][1]>c[n][0],JSON.stringify(c[n]))}
await p.done()}}
