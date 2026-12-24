const fs=require('fs'),path=require('path');const audit=require('./audit.js')
const all=fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map(f=>f.replace('.tsx','')).filter(d=>!/sweep/.test(d))
module.exports=async({open})=>{const T=Date.now();const out=path.join(__dirname,'open');fs.mkdirSync(out,{recursive:true});const done=path.join(__dirname,'open-done');fs.mkdirSync(done,{recursive:true})
 const q=all.filter(d=>!fs.existsSync(path.join(done,d)));await Promise.all([0,1,2,3,4,5].map(async()=>{while(q.length&&Date.now()-T<82000){const d=q.shift();try{const p=await open(d,{nogl:true,deviceScaleFactor:1});
  const sel='[data-stage] [aria-haspopup]:not([aria-haspopup=false]),[data-stage] [aria-expanded=false],[data-stage] [role=combobox]';
  const n=Math.min(4,await p.locator(sel).count());
  const snap=async(k)=>{await p.waitForTimeout(900);const r=await p.evaluate(audit);fs.writeFileSync(path.join(out,d+'__'+k+'.json'),JSON.stringify(r));await p.screenshot({path:path.join(out,d+'__'+k+'.png')})}
  if(/context-menu/.test(d)){await p.locator('[data-stage] *').last().click({button:'right',force:true}).catch(()=>{});await snap('ctx')}
  for(let i=0;i<n;i++){const l=p.locator(sel).nth(i);try{if(!await l.isVisible())continue;await l.click({timeout:1500});await snap(i);await p.keyboard.press('Escape');await p.waitForTimeout(350)}catch(e){}}
  if(!n&&/dialog|sheet|tour|popconfirm|lightbox|toast|hover-card|tooltip/.test(d)){const b=p.locator('[data-stage] button, [data-stage] a').first();if(await b.count()){await b.hover({timeout:1500}).catch(()=>{});await p.waitForTimeout(900);await snap('hover');await b.click({timeout:1500}).catch(()=>{});await snap('click')}}
  fs.writeFileSync(path.join(done,d),'');await p.context().close()}catch(e){console.log(d,e.message.slice(0,200))}}}));console.log('left',q.length)}
