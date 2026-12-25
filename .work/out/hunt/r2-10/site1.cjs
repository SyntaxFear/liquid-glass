const S=require('./site.cjs');S.run(async({ctx,url})=>{const say=(...a)=>console.log(...a);
for(const [name,o,pre] of [['desk',{},''],['tr',{locale:'tr-TR'},'/tr']]){const c=await ctx({...o,nogl:true});const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>say(name,'PAGEERR',e.message.slice(0,300)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|WebGL/i.test(m.text())&&say(name,m.type(),m.text().slice(0,300)))
await p.goto(url+pre+'/docs/combobox');await p.waitForTimeout(900);await p.screenshot({path:`s-${name}-page.png`});
// dock
const t=p.locator('header button[aria-expanded], header [data-slot=navigation-menu-trigger]').first();await t.hover();await p.waitForTimeout(500);await p.screenshot({path:`s-${name}-dock.png`});await p.mouse.move(700,700);await p.waitForTimeout(500);
// code tab
await p.locator('[role=tab]').nth(1).click();await p.waitForTimeout(500);await p.screenshot({path:`s-${name}-code.png`});await p.locator('[role=tab]').nth(0).click();
// full page
await p.screenshot({path:`s-${name}-full.png`,fullPage:true});
// nav through sidebar: client navigations
const links=['date-picker','navbar','sidebar','table-of-contents','video-player','chart','sweep','typography','event-calendar'];
for(const l of links){await p.evaluate(()=>scrollTo(0,900));await p.locator(`aside a[href$="/docs/${l}"]`).first().click();await p.waitForTimeout(900);const r=await p.evaluate(()=>({y:scrollY,h:document.querySelector('h1')?.textContent,t:document.title,w:document.documentElement.scrollWidth-document.documentElement.clientWidth}));say(name,l,JSON.stringify(r))}
// theme while a list is open
await p.goto(url+pre+'/docs/combobox');await p.waitForTimeout(700);
// headings anchors
await p.locator('a[data-toc]').last().click();await p.waitForTimeout(600);say(name,'toc',await p.evaluate(()=>{const a=[...document.querySelectorAll('a[data-toc]')].pop();const e=document.getElementById(a.dataset.toc);return [a.dataset.toc,e.getBoundingClientRect().top,document.querySelector('[data-toc][aria-current]')?.dataset.toc]}));
await p.goto(url+pre+'/docs/navigation-menu#trains');await p.waitForTimeout(600);
await c.close()}
const c=await ctx({phone:true,nogl:true});const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>say('ph PAGEERR',e.message.slice(0,300)));await p.goto(url+'/docs/combobox');await p.waitForTimeout(700);await p.screenshot({path:'s-ph-page.png'});await p.locator('header button').last().click();await p.waitForTimeout(700);await p.screenshot({path:'s-ph-menu.png'});await p.keyboard.press('Escape');await p.waitForTimeout(400);await p.screenshot({path:'s-ph-full.png',fullPage:true})
})
