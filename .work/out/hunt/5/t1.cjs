const fs=require('fs')
module.exports=async({open,browser})=>{
 const samp=(p,fn,act,ms=450)=>(async()=>{ await p.evaluate((f)=>{window.__s=[];const g=eval(f);const t0=performance.now();window.__go=true;const l=()=>{if(!__go)return;__s.push([Math.round(performance.now()-t0),g()]);requestAnimationFrame(l)};l()},`(${fn})`); await act(); await p.waitForTimeout(ms); return p.evaluate(()=>{__go=false;const o=[];let q;for(const [t,v] of __s){const j=JSON.stringify(v);if(j!==q)o.push(t+':'+j);q=j}return o.slice(0,14).join('  ')})})()
 const O={nogl:true}
 let p=await open('glass-item-basic',O)
 console.log('ITEM bg of row 3 ',await samp(p,()=>getComputedStyle(document.querySelectorAll('[data-glass-item-row]')[2]).backgroundColor,()=>p.mouse.click(400,p.__y??400).then(()=>p.locator('[data-glass-item-row]').nth(2).click())))
 console.log('ITEM row1 off    ',await samp(p,()=>[1,2].map(i=>getComputedStyle(document.querySelectorAll('[data-glass-item-row]')[i]).backgroundColor.slice(-6)),()=>p.locator('[data-glass-item-row]').nth(1).click()))
 for(const s of [0,1,2]){ await p.locator('[data-glass-item-row]').nth(1).click(); await p.waitForTimeout(500); const b=await p.locator('[data-glass-item-row]').nth(2).boundingBox(); await p.mouse.move(b.x+90,b.y+30); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout([16,90,250][s]); await p.screenshot({path:`item${s}.png`,clip:{x:200,y:180,width:500,height:420}}) }
 await p.context().close()
 p=await open('glass-listbox-basic',O)
 console.log('LISTBOX highlight',await samp(p,()=>{const e=[...document.querySelectorAll('[data-stage] span')].find(e=>/data-slides/.test(e.className));return e&&Math.round(e.getBoundingClientRect().top)},()=>p.locator('[role=option]').nth(4).click(),700)); await p.context().close()
 p=await open('glass-code-block-fold',O); const lab=()=>{const b=[...document.querySelectorAll('[data-stage] button')].filter(b=>/Show|Read|more|less/i.test(b.textContent)).pop();return [b?.textContent.slice(0,26),b?.querySelectorAll('[data-glass-letter]').length, Math.round(b?.getBoundingClientRect().width)]}
 console.log('CODE label       ',await samp(p,lab,()=>p.locator('[data-stage] button',{hasText:/show/i}).click())); 
 console.log('CODE label back  ',await samp(p,lab,()=>p.locator('[data-stage] button',{hasText:/show|less/i}).click())); await p.context().close()
 p=await open('glass-collapsible-read-more',O); console.log('READMORE label   ',await samp(p,lab,()=>p.locator('[data-stage] button',{hasText:/more/i}).click())); await p.context().close()
 p=await open('glass-calendar-basic',O); console.log('CALENDAR title   ',await samp(p,()=>{const b=document.querySelector('[data-stage] button[aria-expanded]');const w=[...document.querySelectorAll('[data-glass-weeks]')].pop();return [b.textContent,Math.round(b.getBoundingClientRect().left),+(+getComputedStyle(w).opacity).toFixed(1)]},()=>p.locator('[aria-label^="Prev"]').click())); await p.context().close()
 p=await open('glass-event-calendar-basic',O); console.log('EVENTCAL title   ',await samp(p,()=>[document.querySelector('h2').textContent],()=>p.locator('[aria-label^="Prev"]').first().click())); await p.context().close()
 p=await open('glass-audio-player-basic',O); console.log('AUDIO speed      ',await samp(p,()=>{const b=document.querySelector('[data-stage] button[aria-label^="Speed"]');const r=b.getBoundingClientRect();return [b.textContent,Math.round(r.left),Math.round(r.width),Math.round(b.previousElementSibling?.getBoundingClientRect().left)]},()=>p.locator('button[aria-label^="Speed"]').first().click())); await p.context().close()
}
