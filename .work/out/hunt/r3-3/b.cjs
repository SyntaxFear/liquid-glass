const watch = (p) => p.evaluate(() => { window.__l=[]; const t0=performance.now(); const f=()=>{ const o={t:Math.round(performance.now()-t0)}; for(const e of document.querySelectorAll('[data-t],[data-slot=drawer-content],[data-slot=popover-content]')) o[e.dataset.t||e.dataset.slot]=getComputedStyle(e).opacity.slice(0,4)+(e.hasAttribute('data-ending-style')?'end':''); __l.push(o); if(performance.now()-t0<900) requestAnimationFrame(f)}; f() })
const out = async (p,n) => { await p.waitForTimeout(1000); const l=await p.evaluate(()=>__l); let last=''; console.log('##',n,l.filter(({t,...r})=>{const s=JSON.stringify(r),y=s!==last;last=s;return y}).map(({t,...r})=>t+JSON.stringify(r)).join(' ')) }
const b=(p,n)=>p.getByRole('button',{name:n,exact:true})
module.exports = async ({ open, ok }) => {
  const p = await open('nest',{theme:'dark',nogl:true,height:900}); p.setDefaultTimeout(9000)
  for (const [a,q,d] of [['NestSheet','AskSheet','DiscardSheet'],['NestDialog','AskDialog','DiscardDialog']]) {
    await b(p,a).click(); await p.waitForTimeout(700); await b(p,q).click(); await p.waitForTimeout(700)
    await watch(p); await b(p,d).click(); await out(p,d); console.log('focus', await p.evaluate(()=>document.activeElement.innerText))
  }
  const c = await open('bar',{theme:'dark',nogl:true}); ; c.setDefaultTimeout(9000)
  await b(c,'Choose').click(); await c.waitForTimeout(600); await b(c,'Bin').click(); await c.waitForTimeout(600); await watch(c); await b(c,'Delete it').click(); await out(c,'bar dialog'); 
  await b(c,'Choose').click(); await c.waitForTimeout(600); await b(c,'Archive').click(); await c.waitForTimeout(700); await watch(c); await b(c,'Yes archive').click(); await out(c,'bar popconfirm'); console.log('focus', await c.evaluate(()=>document.activeElement.innerText.slice(0,20)))
}
