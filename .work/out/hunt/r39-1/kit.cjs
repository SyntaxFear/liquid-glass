const fs=require('fs'),cp=require('child_process')
exports.D='/tmp/p39-1'; fs.mkdirSync(exports.D,{recursive:true})
exports.hook=(p)=>p.evaluate(()=>{ if(window.draws!==undefined)return; window.draws=0;window.pics=0; for(const [k,v] of [['texImage2D','pics'],['texSubImage2D','pics'],['drawArrays','draws'],['drawElements','draws']]){const f=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(...a){window[v]++;return f.apply(this,a)}}})
// rest: until no draws over 1.5 s, up to max
exports.rest=async(p,max=12000)=>{await exports.hook(p);const t=Date.now();let same=0;while(Date.now()-t<max){const a=await p.evaluate(()=>window.draws);await p.waitForTimeout(500);const b=await p.evaluate(()=>window.draws);same=a===b?same+1:0;if(same>=3)return true}return false}
exports.shot=(p,n,o={})=>p.screenshot({path:`${exports.D}/${n}.png`,...o})
exports.diff=(a,b,n)=>{const r=cp.spawnSync('compare',['-metric','AE','-fuzz','6%',`${exports.D}/${a}.png`,`${exports.D}/${b}.png`,`${exports.D}/${n||'diff'}.png`],{encoding:'utf8'});return r.stderr}
exports.fresh=async(open,p,scene,o)=>{const s=await p.evaluate(()=>JSON.stringify(window.state));const q=await open(scene,{...o,wait:0});await q.evaluate((s)=>{location.hash=encodeURIComponent(s);location.reload()},s);await q.waitForTimeout(500);await q.waitForSelector('#root > *');return q}
exports.idle=async(p)=>{await exports.rest(p);const a=await p.evaluate(()=>[window.draws,window.pics]);await p.waitForTimeout(2000);const b=await p.evaluate(()=>[window.draws,window.pics]);return [b[0]-a[0],b[1]-a[1]]}
