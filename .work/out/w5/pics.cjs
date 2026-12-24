const fs=require('fs'),path=require('path');const tag=process.argv[2]==='main'?'before':'after';const only=process.env.O?.split(',')
module.exports=async({browser,url})=>{
 const t0=Date.now(); const go=async(d,{c='',gl=1,phone,wait=1500,theme='dark',...o}={})=>{const x=await browser.newContext({viewport:phone?{width:390,height:844}:{width:900,height:760},...(phone?{hasTouch:true,isMobile:true}:{}),colorScheme:theme,...o});if(!gl)await x.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}});const p=await x.newPage();p.on('pageerror',e=>console.log('PE',d,e.message.slice(0,200)));p.on('console',m=>m.type()==='error'&&!/404|Failed/.test(m.text())&&console.log('CE',d,m.text().slice(0,200)));await p.goto(`${url}index.html?strict=1&theme=${theme}&d=${d}&c=${encodeURIComponent(c)}`);await p.waitForSelector('[data-stage]',{state:'attached',timeout:60000});await p.waitForTimeout(wait);return p}
 const shot=async(p,n)=>{await p.screenshot({path:`${__dirname}/${n}-${tag}.png`});await p.context().close()}
 const S={
 'R5-7.1-dialog':async n=>shot(await go('p-dialog',{c:'w-160',phone:1}),n),
 'R5-7.1-sheet':async n=>shot(await go('p-bottom',{c:'w-160',phone:1}),n),
 'R5-7.1-command':async n=>shot(await go('p-command',{c:'w-160',phone:1}),n),
 'R5-7.1-sidesheet-low':async n=>shot(await go('p-end',{c:'h-200',viewport:{width:900,height:380}}),n),
 'R5-7.2':async n=>shot(await go('widths',{wait:3000}),n),
 'R5-1.4':async n=>shot(await go('nav-block',{}),n),
 'R5-1.8':async n=>shot(await go('p-dialog',{c:'h-60'}),n),
 'R5-1.9':async n=>shot(await go('p-menu',{c:'p-0'}),n),
 'R5-1.9-popover':async n=>shot(await go('p-popover',{c:'p-0',viewport:{width:900,height:340}}),n),
 'R4-10.1':async n=>{const p=await go('glass-phone-input-basic',{reducedMotion:'reduce'});await p.locator('[aria-haspopup]').first().click();await p.waitForTimeout(700);const st=()=>p.evaluate(()=>{const l=[...document.querySelectorAll('[role=listbox]')].find(e=>e.getBoundingClientRect().height>20),h=l.querySelector('[data-highlighted]'),r=h?.getBoundingClientRect(),b=l.getBoundingClientRect();return JSON.stringify({top:l.scrollTop,hi:h?.textContent,insight:!!r&&r.top>=b.top-1&&r.bottom<=b.bottom+1})});console.log('phone open',await st());for(const k of ['5','5']){await p.keyboard.type(k);await p.waitForTimeout(400);console.log('typed',await st())}await shot(p,n)},
 'R4-10.1-nogl':async n=>{const p=await go('glass-phone-input-basic',{gl:0});await p.locator('[aria-haspopup]').first().click();await p.waitForTimeout(700);await p.keyboard.type('5');await p.waitForTimeout(500);await shot(p,n)},
 'R4-10.3':async n=>{const p=await go('glass-sweep-options',{phone:1});console.log('sweep',await p.evaluate(()=>{const s=document.querySelector('[data-stage]').getBoundingClientRect();return [...document.querySelectorAll('[role=radiogroup],[role=tablist],[aria-label=Colours]')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.left-s.left),Math.round(s.right-r.right)]}).join('  ')+' page '+document.documentElement.scrollWidth}));await shot(p,n)},
 'R4-10.4':async n=>shot(await go('p-popover',{gl:0}),n),
 'R4-10.4-light':async n=>shot(await go('p-popover',{gl:0,theme:'light'}),n),
 'R4-10.4-gl':async n=>shot(await go('p-popover',{}),n),
 'R4-10.5':async n=>{const p=await go('glass-rich-text-editor-page',{gl:0});await p.evaluate(()=>{let e=document.querySelector('[role=toolbar]');while(e&&getComputedStyle(e).overflowY!=='auto')e=e.parentElement;e.scrollTop=96});await p.waitForTimeout(500);console.log(await p.evaluate(()=>[...document.querySelectorAll('[role=toolbar],[role=toolbar] [data-glass-host]')].map(e=>getComputedStyle(e).backdropFilter).join()));await shot(p,n)},
 'split':async n=>{const p=await go('glass-split-button-remember',{});await p.locator('[aria-haspopup]').first().click();await p.waitForTimeout(3000);await shot(p,n)},
 'split-light':async n=>{const p=await go('glass-split-button-remember',{theme:'light'});await p.locator('[aria-haspopup]').first().click();await p.waitForTimeout(3000);await shot(p,n)},
 'R5-7.6-square':async n=>{const p=await go('square',{wait:3500});console.log('video',await p.evaluate(()=>{const v=document.querySelector('video'),r=v.getBoundingClientRect();return [getComputedStyle(v).visibility,v.readyState,r.width,v.paused].join()}));await shot(p,n)},
 'R5-7.6-same':async n=>shot(await go('noauto',{wait:3500}),n),
 'R5-7.6-bad':async n=>shot(await go('badposter',{wait:3500}),n),
 'R5-7.6-auto':async n=>{const p=await go('auto',{wait:3000});console.log('auto',await p.evaluate(()=>{const v=document.querySelector('video');return [getComputedStyle(v).visibility,v.paused,v.currentTime>0,v.getBoundingClientRect().width,!!document.querySelector('[data-video-cover]')].join()}));await shot(p,n)},
 }
 for(const n in S){if(only&&!only.some(o=>n.startsWith(o)))continue;await S[n](n);console.log(n,Date.now()-t0)}}
