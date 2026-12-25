const S=require('./site.cjs'),fs=require('fs');S.run(async({ctx,url,montage})=>{
const c0=await ctx({phone:true,nogl:true});let p=await c0.newPage();await p.goto(url+'/docs/combobox');await p.waitForTimeout(700);await p.locator('header button:visible').last().tap();await p.waitForTimeout(900);await p.screenshot({path:'s-ph-menu.png'});await c0.close();
const c=await ctx({});p=await c.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GL Driver/i.test(m.text())&&console.log(m.type(),m.text().slice(0,200)));
await p.addInitScript(()=>{window.__gl=[];const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){const r=g.call(this,t,...a);if(/webgl/.test(t)&&r&&!__gl.some(x=>x.r===r)){__gl.push({r});this.addEventListener('webglcontextlost',()=>{window.__lost=(window.__lost||0)+1})}return r}});
await p.goto(url+'/docs/components');await p.waitForTimeout(2500);const n=await p.locator('[data-tile]').count();const t0=Date.now();
const H=await p.evaluate(()=>document.documentElement.scrollHeight);let y=0,i=0;for(;y<H&&Date.now()-t0<62000;y+=2400){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(700)}
console.log('tiles',n,'H',H,'y',y,await p.evaluate(()=>[__gl.length,__gl.filter(x=>x.r.isContextLost()).length,window.__lost]));
await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(3000);await p.screenshot({path:'c-top-back.png',timeout:25000}).catch(e=>console.log('shot',e.message.slice(0,80)));
})
