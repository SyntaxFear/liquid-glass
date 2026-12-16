module.exports = async ({ open, ok }) => {
  const vals=(p)=>p.evaluate(()=>[...document.querySelectorAll('[data-date-field] input:not([type=hidden])')].map(i=>(i===document.activeElement?'>':'')+(i.value||'-')).join('|'))
  let p=await open('glass-date-range-picker-basic',{nogl:true})
  const f=p.locator('[data-date-field] input:not([type=hidden])')
  await f.first().click(); await p.keyboard.type('0112202701152027',{delay:20}); console.log(await vals(p)); await f.first().click()
  for(const c of '01/12/2027 - 01/20/2027'){await p.keyboard.type(c); await p.waitForTimeout(30); console.log(JSON.stringify(c),await vals(p))}
  await p.close()
  p=await open('glass-date-reel-basic',{theme:'dark',nogl:true}); const y=p.locator('input[data-type=year]'); await y.focus(); await p.keyboard.type('27'); await p.keyboard.press('Tab'); await p.waitForTimeout(1500); console.log(await p.evaluate(()=>[...document.querySelectorAll('input')].map(i=>i.value).join()))
}
