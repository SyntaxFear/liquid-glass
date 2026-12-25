// Popover and Dropdown Menu round a button near the top and the foot of a low window.
module.exports=async({open,ok})=>{for(const d of ['glass-popover-basic','glass-dropdown-menu-basic'])for(const at of ['start','end']){const p=await open(d,{nogl:true,width:700,height:340});const t=p.locator('[data-stage] [aria-haspopup]').first()
 await p.addStyleTag({content:'body{padding:0 0 600px}[data-stage]{min-height:0!important;padding:0!important}'})
 await t.evaluate((e,at)=>e.scrollIntoView({block:at}),at);await p.waitForTimeout(300);await t.click();await p.waitForTimeout(900)
 const r=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-glass-popup]')].find(e=>e.getBoundingClientRect().height>5);const b=e.getBoundingClientRect(),a=document.querySelector('[data-stage] [aria-haspopup]').getBoundingClientRect();return {side:e.dataset.side,t:b.top,b:b.bottom,at:a.top,ab:a.bottom}})
 ok(d+' '+at,r.t>=0&&r.b<=340&&r.t<=r.at+1&&r.b>=r.ab-1,JSON.stringify(r)); await p.context().close()}}
