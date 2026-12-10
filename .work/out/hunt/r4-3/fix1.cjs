const S=process.env.PATCH==='1'?'after':'before'
const NG=()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}
module.exports=async({browser,url})=>{
 const mk=async(gl,phone)=>{const c=await browser.newContext({viewport:phone?{width:390,height:844}:{width:900,height:760},hasTouch:!!phone,isMobile:!!phone,colorScheme:'dark'});if(!gl)await c.addInitScript(NG);const p=await c.newPage();p.setDefaultTimeout(gl?45000:6000);p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));return p}
 const st=(p)=>p.evaluate(()=>{const v=e=>!!e&&e.checkVisibility()&&!e.hasAttribute('data-closed');return `host=${[...document.querySelectorAll('[data-t=host]')].some(v)} in=${[...document.querySelectorAll('[data-t=in]')].some(v)} focus=${document.activeElement.getAttribute('aria-label')||document.activeElement.innerText?.slice(0,10)} [${__log.splice(0).join(',')}]`})
 const go=async(p,h,i,tap)=>{await p.goto(`${url}index.html?d=mx&theme=dark&h=${h}&i=${i}`);const t=p.locator('button').filter({hasText:'Host'}).first();await p.waitForTimeout(500);await (tap?t.tap():t.click());await p.waitForTimeout(700);const g=p.locator('button,[role=menuitem]').filter({hasText:/^(Go)+$/}).first();await (tap?g.tap():g.click());await p.waitForTimeout(1000)}
 const p=await mk(false)
 if(S==='after'){
  await go(p,'popover','sheet');console.log('open',await st(p));await p.keyboard.type('abc');console.log('typed',await p.locator('[data-t=in] input').inputValue());
  await p.mouse.click(450,60);await p.waitForTimeout(600);console.log('dim pressed',await st(p));
  await p.locator('button').filter({hasText:/^(Go)+$/}).first().click();await p.waitForTimeout(800);await p.locator('[data-t=in] button').filter({hasText:'Shut'}).click();await p.waitForTimeout(700);console.log('Shut',await st(p))
  for(let i=0;i<4;i++)await p.keyboard.press('Tab');await p.waitForTimeout(400);console.log('tabbed out',await st(p))
  await go(p,'popover','sheet');await p.locator('[data-t=in] button').filter({hasText:'Shut'}).click();await p.waitForTimeout(700);await p.mouse.click(450,700);await p.waitForTimeout(400);console.log('press outside',await st(p))
  await go(p,'popover','dialog');await p.mouse.click(30,730);await p.waitForTimeout(500);console.log('dialog, dim',await st(p));await p.mouse.click(30,730);await p.waitForTimeout(500);console.log('outside',await st(p))
  const t=await mk(false,true);await go(t,'popover','sheet',true);console.log('phone',await st(t));await t.touchscreen.tap(195,60);await t.waitForTimeout(700);console.log('phone dim',await st(t))
 }
 for(const h of ['menu','dropdown']){await go(p,h,'dialog');await st(p);const t=p.locator('button').filter({hasText:'Host'}).first();await t.click();await p.waitForTimeout(900);console.log(h,'opened again after a dialog inside it was asked for:',await st(p))}
 const g=await mk(true);await go(g,'popover','sheet');await g.waitForTimeout(1500);await g.screenshot({path:`${__dirname}/f1-sheet-${S}.png`});await go(g,'sheetpop','dialog');await g.waitForTimeout(1500);await g.screenshot({path:`${__dirname}/f1-dialog-${S}.png`})
}
