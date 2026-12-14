// node pics.cjs <tree> <before|after> [names]: the same moments, one sheet per finding
process.env.SSR='1';process.env.EXTRA='../r6-6/none.tsx'
const fs=require('fs'),W='/home/user/liquid-glass/.work',L=require(W+'/out/hunt/r4-7/lab.cjs');const [t,when,...only]=process.argv.slice(2),site=`${W}/out/${t}/settings-site`
const mk=L.build;L.build=x=>{if(process.env.REUSE&&fs.existsSync(site+'/html.json'))return site;const o=mk(x);fs.rmSync(site,{recursive:true,force:true});fs.cpSync(o,site,{recursive:true});return site}
const NOGL=()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}
const tab=(name)=>async p=>{for(let i=0;i<14;i++){await p.keyboard.press('Tab');await p.waitForTimeout(60);if(await p.evaluate(n=>{const e=document.activeElement;return(e.getAttribute('aria-label')||e.textContent||'').trim().startsWith(n)},name))break}}
const type=s=>async p=>{await p.locator('[data-stage] input').first().focus();await p.keyboard.type(s,{delay:50})}
const press=async p=>p.locator('[data-stage] button').first().click()
const J={
 A2:{forced:1,list:[['glass-tabs-basic',tab('Week')],['glass-tab-bar-basic',tab('Music')],['glass-pagination-basic',tab('Page 3')],['glass-toolbar-basic',tab('Style')],['glass-split-button-basic',tab('Send')],['glass-carousel-vertical',tab('Slide')],['glass-button-group-basic',async p=>{await tab('Back')(p);await p.keyboard.press('ArrowRight')}],['glass-event-calendar-basic',tab('Previous')]]},
 A3:{forced:1,list:[['glass-typography-basic']]},
 A4:{font:24,list:[['glass-tab-bar-basic']]},
 B1:{forced:1,list:[['glass-date-reel-basic',async p=>p.keyboard.press('Tab')]]},
 B2:{forced:1,list:[['glass-color-picker-basic',press],['glass-floating-window-basic']]},
 B3:{forced:1,list:[['glass-form-basic'],['glass-action-button-basic'],['glass-floating-action-button-basic'],['glass-slide-to-confirm-mirror'],['glass-dialog-basic',press],['glass-toast-basic',press],['glass-popconfirm-basic',press],['glass-tour-basic',async p=>p.locator('[data-stage] button').last().click()],['glass-chip-basic'],['glass-menubar-basic'],['glass-input-group-basic'],['glass-navbar-basic'],['glass-breadcrumb-basic'],['glass-message-basic'],['glass-kanban-basic'],['glass-lightbox-basic']]},
 B4:{forced:1,list:[['glass-otp-input-basic',type('4821')]]},
 B9:{server:1,list:[['glass-toast-basic']]},
 B11:{print:1,list:['checkbox','radio-group','switch','range-slider','progress','glass-stepper-basic','glass-toggle-basic','glass-toggle-group-basic','glass-choice-card-basic','glass-data-table-basic','glass-color-picker-basic','glass-timeline-basic'].map(x=>[x])},
 B13:{list:[['glass-navbar-basic',tab('The page')],['glass-banner-basic',tab('The page')],['glass-navbar-bar',tab('The article')],['glass-navbar-fold',tab('The app')],['glass-navigation-menu-navbar',tab('The page')]]},
}
L.run(t,async({browser,url})=>{const html=JSON.parse(fs.readFileSync(site+'/html.json')),css=fs.readdirSync(site+'/assets').filter(f=>f.endsWith('.css'))
 for(const [k,j] of Object.entries(J)){if(only.length&&!only.includes(k))continue;const q=[];for(const theme of j.print?['light']:['dark','light'])for(const [id,f] of j.list)q.push([id,f,theme,q.length]);const out=[]
  await Promise.all(Array.from({length:4},async()=>{for(let e;(e=q.shift());){const [id,f,theme,n]=e;const c=await browser.newContext({viewport:{width:640,height:560},colorScheme:theme,deviceScaleFactor:2,reducedMotion:'reduce',...(j.forced?{forcedColors:'active'}:{}),javaScriptEnabled:!j.server});if(!j.server)await c.addInitScript(NOGL);const p=await c.newPage();p.setDefaultTimeout(15000);const g=`${W}/out/a6/tmp-${when}-${k}-${n}.png`
   try{if(j.server){const s=`s-${id}-${theme}.html`;fs.writeFileSync(`${site}/${s}`,`<!doctype html><html data-theme="${theme}"><head><meta charset="utf-8">${css.map(h=>`<link rel="stylesheet" href="./assets/${h}">`).join('')}</head><body><section data-stage class="relative flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-stage px-4 py-10">${html[id]}</section></body></html>`);await p.goto(url+s);await p.waitForTimeout(400)
      console.log(k,theme,await p.evaluate(()=>{const b=document.querySelector('[data-stage] button').getBoundingClientRect(),r=[...document.querySelectorAll('[class*="group/toaster"]')].map(e=>{const s=getComputedStyle(e),q=e.getBoundingClientRect();return[s.position,s.display,q.width,q.height].join(' ')});return`button at ${b.x},${b.y}; region ${r}`}));fs.unlinkSync(`${site}/${s}`)}
    else{await p.goto(`${url}index.html?d=${id}&theme=${theme}`);await p.waitForSelector('[data-stage] > *',{state:'attached'});if(j.font)await p.addStyleTag({content:`html{font-size:${j.font}px}`});await p.waitForTimeout(900);if(f)await f(p);await p.waitForTimeout(900)}
    if(j.print){await p.emulateMedia({media:'print'});await p.pdf({path:g+'.pdf',width:'640px',height:(id.includes('table')?'1000px':'560px'),pageRanges:'1'});require('child_process').execSync(`pdftoppm -r 192 -png -singlefile ${g}.pdf ${g.slice(0,-4)} 2>/dev/null`);fs.unlinkSync(g+'.pdf')}else await p.screenshot({path:g,caret:'initial'})
    out.push([`${id.replace('glass-','')} ${theme}`,g,n])}catch(x){console.log(k,id,x.message.slice(0,150))}await c.close()}}))
  out.sort((a,b)=>a[2]-b[2]);const cols=Math.min(out.length,j.list.length>8?6:out.length<=4?out.length:4);await L.montage(browser,`${W}/out/a6/${k}-${when}.png`,cols,out.length<=4?560:400,out);for(const o of out)fs.unlinkSync(o[1])}
})
