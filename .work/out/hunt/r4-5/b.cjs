const D=__dirname+'/'
module.exports=async({open})=>{
 const track=()=>{ // record each row's seen top per frame
  window.rec=(ms)=>new Promise(r=>{const out=[];const t0=performance.now();const f=()=>{const t=document.querySelector('table').getBoundingClientRect().top;out.push([Math.round(performance.now()-t0),Object.fromEntries([...document.querySelectorAll('tr[data-glass-row]')].map(x=>[x.dataset.glassRow,[Math.round(x.getBoundingClientRect().top-t),+(+getComputedStyle(x).opacity).toFixed(2)]]))]);performance.now()-t0<ms?requestAnimationFrame(f):r(out)};f()})}
 const jumps=(out,lim=60)=>{let w=[];for(let i=1;i<out.length;i++){const dt=out[i][0]-out[i-1][0];for(const k in out[i][1]){const a=out[i-1][1][k],b=out[i][1][k];if(a&&b&&Math.abs(b[0]-a[0])>lim)w.push(`${out[i][0]}ms(${dt}) ${k} ${a[0]}->${b[0]}`)}}return w.slice(0,6).join(' ; ')||'smooth'}
 const O={nogl:true,theme:'dark',width:900,height:900}
 const go=async(p,name,fn,lim)=>{const r=p.evaluate(()=>rec(900));await fn();const o=await r;console.log(name,'|',jumps(o,lim),'| frames',o.length,'end',JSON.stringify(Object.entries(o.at(-1)[1]).slice(0,9).map(([k,v])=>k+':'+v)))}
 for(const s of ['t8','t23','tstick','tsorted','tstack']){ const p=await open('s:1:'+s,O); await p.evaluate(track)
  await go(p,s+' del2',()=>p.evaluate(()=>del(2)))
  await go(p,s+' add1',()=>p.evaluate(()=>addAt(1)))
  await go(p,s+' del,del,back fast',async()=>{await p.evaluate(()=>del(0));await p.waitForTimeout(80);await p.evaluate(()=>del(0));await p.waitForTimeout(80);await p.evaluate(()=>back({id:'r0',name:'Name 0000',note:'x',n:3},0))})
  if(s!=='tstack')await go(p,s+' sort while sliding',async()=>{await p.locator('thead button').first().click();await p.waitForTimeout(60);await p.evaluate(()=>del(3));await p.waitForTimeout(60);await p.locator('thead button').first().click()},200)
  await go(p,s+' del last',()=>p.evaluate(()=>del(0)))
  if(s==='t8'){await p.locator('input').first().fill('Name 000'); await p.waitForTimeout(300); await go(p,s+' filter',()=>p.locator('input').first().fill('Name 0004')); await go(p,s+' unfilter',()=>p.locator('input').first().fill('')); await go(p,s+' filter+del',async()=>{await p.locator('input').first().fill('0');await p.waitForTimeout(100);await p.evaluate(()=>del(1))}); await p.locator('tbody button').first().click(); await p.waitForTimeout(500); await p.screenshot({path:D+'b-t8.png'}); await go(p,s+' del under open detail',()=>p.evaluate(()=>del(0))); await p.evaluate(()=>all(0)); await p.waitForTimeout(400); await p.screenshot({path:D+'b-t8e.png'}); await p.evaluate(()=>all(1)); await p.waitForTimeout(400); await p.screenshot({path:D+'b-t81.png'}); }
  if(s==='t23'){ await go(p,'t23 page2',()=>p.locator('nav button, nav a').last().click()); await go(p,'t23 del on p2',()=>p.evaluate(()=>del(8))); await go(p,'t23 del on p1 while p2',()=>p.evaluate(()=>del(1))); await go(p,'t23 page+del',async()=>{await p.locator('nav button, nav a').last().click();await p.waitForTimeout(50);await p.evaluate(()=>del(0))})
   await p.evaluate(()=>all(8)); await p.waitForTimeout(500); await p.evaluate(()=>del(7)); await p.waitForTimeout(500); await p.screenshot({path:D+'b-t23.png'}) }
  if(s==='tsorted')for(let i=0;i<3;i++)await go(p,'tick',()=>p.evaluate(()=>tick()),400)
  await p.context().close() }
 for(const s of ['t2000','t2000p']){ const t=Date.now(); const p=await open('s:1:'+s,O); console.log(s,'open',Date.now()-t); await p.evaluate(track)
  const cost=(name,f)=>p.evaluate(async([f])=>{const t=performance.now();eval(f);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return Math.round(performance.now()-t)},[f]).then(x=>console.log(s,name,x,'ms'))
  await cost('del','del(2)');await p.waitForTimeout(700);await cost('tick','tick()');await p.waitForTimeout(400);await cost('rev','rev()');await p.waitForTimeout(700);await cost('sort',"document.querySelector('thead button').click()");await p.waitForTimeout(700);await cost('all',"document.querySelector('thead input').click()");await p.waitForTimeout(400);await p.screenshot({path:D+`b-${s}.png`});await p.context().close()}
}
