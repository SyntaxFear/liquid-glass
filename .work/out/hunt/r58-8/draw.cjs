const {execFileSync}=require('child_process')
module.exports=async({open,ok})=>{const p=await open('draw/Draw',{width:800,height:860,wait:4500,quiet:true});
const see=async(f)=>{f=`${__dirname}/pic/draw-${f}.png`;await p.screenshot({path:f});const pts=await p.evaluate(()=>[...document.querySelectorAll('[data-n]')].map(e=>{const r=e.getBoundingClientRect();return[e.dataset.n,Math.round(r.left+120),Math.round(r.top+r.height/2)]}));return JSON.parse(execFileSync('python3',['-c',`import json,sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGB');print(json.dumps({n:i.getpixel((x,y)) for n,x,y in json.loads(sys.argv[2])}))`,f,JSON.stringify(pts)]))}
const a=await see('1');await p.waitForTimeout(3000);await p.mouse.move(600,300);await p.mouse.wheel(0,20);await p.waitForTimeout(2500);const c=await see('2')
for(const n of Object.keys(a)){ok(`${n}: the line is under the glass`,a[n][0]-a[n][1]>70,JSON.stringify(a[n]));ok(`${n}: after a scroll`,c[n][0]-c[n][1]>70,JSON.stringify(c[n]))}
await p.done()}
