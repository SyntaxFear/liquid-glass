process.env.BARS='1'; const D='/home/user/liquid-glass/.work/out/t2/also-'
module.exports = async ({ open, ok }) => {
  for (const d of ['calendar-basic','calendar-marks','sortable-list-grid','sortable-list-group','kanban-cards','event-calendar-details']) { const p=await open('glass-'+d,{theme:'dark',nogl:true,width:1000,height:760}); await p.waitForTimeout(600); await p.screenshot({path:D+d+'.png'}); await p.close() }
  let p=await open('glass-kanban-basic',{theme:'dark',nogl:true,width:1000,height:700}); const cols=()=>p.evaluate(()=>[...document.querySelectorAll('section')].slice(0).map(s=>[...s.querySelectorAll('[data-sortable-row]')].map(r=>r.textContent.slice(0,14)).join(',')).filter(Boolean).join(' | '))
  const act=()=>p.evaluate(()=>document.activeElement.textContent.slice(0,30)||document.activeElement.getAttribute('aria-label')||document.activeElement.tagName)
  console.log(await cols()); await p.evaluate(()=>{const c=[...document.querySelectorAll('[data-sortable-row]')].filter(r=>/ferry/.test(r.textContent)).at(-1);const f=c.matches('[tabindex]')?c:c.querySelector('[tabindex],button');f.focus()}); console.log('on',await act())
  for(const k of ['Space','ArrowRight','ArrowDown','Space']){await p.keyboard.press(k);await p.waitForTimeout(500);if(k==='ArrowDown')await p.screenshot({path:D+'kanban-held.png'})} await p.waitForTimeout(600); console.log(await cols(),'on',await act()); await p.keyboard.press('Space');await p.keyboard.press('ArrowLeft');await p.waitForTimeout(400);await p.keyboard.press('Escape');await p.waitForTimeout(700); console.log('escape',await cols(),'on',await act())
  await p.close()
  p=await open('glass-time-picker-basic',{theme:'dark',nogl:true,height:460}); await p.locator('[data-time-field] button').click(); await p.waitForTimeout(900); await p.screenshot({path:D+'time-low.png'})
}
