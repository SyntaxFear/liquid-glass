// node run.cjs <tree> <script>: the kept build (mk.cjs), pages with demos
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'); const t=process.argv[2]
L.build=()=>__dirname+'/site-'+t.replace('/',''); if(t==='fix')L.tree=()=>'/x'
const NOGL=()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}
exports.ids=require('fs').readFileSync('/home/user/liquid-glass/.work/ids.txt','utf8').trim().split('\n')
if(require.main===module) L.run(t,async(x)=>{
 x.errs=[]
 x.page=async(d,{theme='light',nogl=true,reduced,phone,width=900,height=760,wait=700,css,media,...o}={})=>{const c=await x.browser.newContext({viewport:phone?{width:390,height:844}:{width,height},...(phone?{hasTouch:true,isMobile:true,deviceScaleFactor:2}:{}),colorScheme:theme,reducedMotion:reduced?'reduce':'no-preference',...o});if(nogl)await c.addInitScript(NOGL);const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>x.errs.push([d,'PAGE '+e.message.slice(0,300)]));p.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&x.errs.push([d,m.text().slice(0,500)]))
  await p.goto(`${x.url}index.html?d=${d}&theme=${theme}`);await p.waitForSelector('[data-stage] > *',{state:'attached',timeout:60000});await p.waitForTimeout(wait);return p}
 x.each=async(ids,fn,n=3)=>{const q=[...ids];const t0=Date.now();const left=[];await Promise.all(Array.from({length:n},async()=>{for(let id;(id=q.shift());){if(Date.now()-t0>(+process.env.MAX||150000)){left.push(id);continue}try{await fn(id)}catch(e){console.log('ERR',id,e.message.slice(0,200))}}}));if(left.length)console.log('LEFT',left.join(' '))}
 await require(require('path').resolve(process.argv[3]))(x); for(const e of x.errs)console.log('CONSOLE',...e)
})
