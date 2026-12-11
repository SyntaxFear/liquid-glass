const NG=()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}}
module.exports=async({browser,url},gl)=>{
 const c=await browser.newContext({viewport:{width:1000,height:800},colorScheme:'dark'});if(!gl)await c.addInitScript(NG);const p=await c.newPage();p.setDefaultTimeout(gl?30000:8000);p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));p.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&console.log('CONSOLE',m.text().slice(0,250)))
 const st=()=>p.evaluate(()=>{const v=e=>!!e&&e.isConnected&&e.checkVisibility({opacityProperty:true})&&!e.closest('[data-closed]');const some=s=>[...document.querySelectorAll(s)].some(v)?1:0;const inn=[...document.querySelectorAll('[data-t=in],[role=dialog],[role=alertdialog]')].some(e=>v(e)&&!e.matches('[data-t=host]')&&(e.matches('[data-t=in]')||!e.querySelector('[data-t=host]')&&!e.matches('[data-t=beside]')&&!/Day two|Around/.test(e.innerText)));const a=document.activeElement;return `host=${some('[data-t=host]')} in=${inn?1:0}${some('[data-t=beside]')?' beside':''} f=${a.id||a.getAttribute('aria-label')||a.innerText?.slice(0,8).replace(/\n/g,' ')||a.tagName} [${__log.splice(0).join(',')}]`})
 const w=gl?2500:0
 const host=async(h,i,x='')=>{await p.goto('about:blank');await p.goto(`${url}index.html?d=hold&theme=dark&h=${h}&i=${i}${x}`);await p.waitForSelector('[data-stage]');await p.waitForTimeout(700+w)
  if(h==='calendar')await p.locator('[data-event-value]').first().click();else{const t=p.locator('button,a').filter({hasText:/^(Host)+$/}).first();if(h==='hover')await t.hover();else if(h==='nav'&&process.env.HOVER)await t.hover();else await t.click()}
  await p.waitForTimeout(900+w)}
 const btn=t=>p.locator('button').filter({hasText:new RegExp(`^(${t})+$`)}).first()
 return {p,st,host,btn}}
