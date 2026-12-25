const watch = (p) => p.evaluate(() => { window.__l=[]; const t0=performance.now(); const f=()=>{ const o={t:Math.round(performance.now()-t0)}; for(const e of document.querySelectorAll('[data-t],[role=dialog],[role=alertdialog]')) { const k=(e.dataset.t||e.getAttribute('aria-labelledby')&&e.dataset.slot||'x'); o[k+(o[k]?'2':'')]=[(e.innerText||'').replace(/\s+/g,' ').slice(0,46), +(+getComputedStyle(e).opacity).toFixed(2), e.hasAttribute('data-ending-style')||e.hasAttribute('data-closed')?'end':'', Math.round(e.getBoundingClientRect().top)].join('|') } __l.push(o); if(performance.now()-t0<900) requestAnimationFrame(f)}; f() })
const out = async (p,n) => { await p.waitForTimeout(1000); const l=await p.evaluate(()=>__l); let last=''; console.log('##',n); for(const {t,...r} of l){ const s=JSON.stringify(r); if(s!==last && (!/0\.\d/.test(s)||t%3==0)) console.log(t,s); last=s } }
const b=(p,n)=>p.getByRole('button',{name:n,exact:true})
module.exports = async ({ open, ok }) => {
  const p = await open('nest',{theme:'dark',nogl:true,height:900})
  for (const [a,q,d] of [['NestSheet','AskSheet','DiscardSheet'],['NestDialog','AskDialog','DiscardDialog']]) {
    await b(p,a).click(); await p.waitForTimeout(700); await b(p,q).click(); await p.waitForTimeout(700)
    await watch(p); await b(p,d).click(); await out(p,d)
    ok('both gone '+a, await p.locator('[role=dialog]:visible,[role=alertdialog]:visible').count()===0)
  }
  await b(p,'Who Guide').click(); await p.waitForTimeout(600); await watch(p); await b(p,'Shut').click(); await out(p,'who close')
  await b(p,'Who Driver').click(); await p.waitForTimeout(500); console.log(await p.locator('[data-t=who]').innerText()); 
  await p.keyboard.press('Escape'); await p.waitForTimeout(40); await b(p,'Who Guide').click({force:true}); await p.waitForTimeout(600); console.log('reopened', await p.locator('[data-t=who]').innerText().catch(()=> 'none')); await p.keyboard.press('Escape'); await p.waitForTimeout(400)
  await b(p,'Win Guide').click(); await p.waitForTimeout(700); await watch(p); await p.getByRole('dialog').getByRole('button',{name:'Close'}).click(); await out(p,'window')
  await b(p,'Tour').click(); await p.waitForTimeout(700); await b(p,'Next').click(); await p.waitForTimeout(700); await watch(p); await b(p,'Done').click(); await out(p,'tour')
  // alert
  await b(p,'Err').click(); await p.waitForTimeout(500); await b(p,'NoErr').click(); await p.waitForTimeout(80); const mid=await p.getByText('Not paid').locator('xpath=ancestor::*[contains(@class,"grid")][1]').innerText().catch(()=> '?'); await b(p,'Err2').click(); await p.waitForTimeout(700); console.log('alert', JSON.stringify(mid), JSON.stringify(await p.getByRole('alert').innerText()))
  await p.screenshot({path:__dirname+'/a-alert.png'})
  await p.context().close()
  const c = await open('glass-floating-window-call',{theme:'dark',nogl:true}); await c.getByRole('button',{name:'Call Amina'}).click(); await c.waitForTimeout(2600); await watch(c); await c.getByRole('button',{name:'End call'}).click(); await out(c,'call')
  const m = await open('glass-command-dialog',{theme:'dark',nogl:true}); await m.locator('button').first().click(); await m.waitForTimeout(700); await watch(m); await m.getByRole('option').nth(2).click(); await out(m,'command')
}
