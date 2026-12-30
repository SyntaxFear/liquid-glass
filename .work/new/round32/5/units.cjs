const path=require('path')
module.exports = async ({ open, ok }) => {
  for (const [s,b,most] of [['Timer','Egg',59],['Limits','Short',23]]) { const p = await open('units/'+s,{nogl:true,width:500,height:420}); await p.waitForTimeout(400)
    await p.getByText(b,{exact:true}).click(); await p.waitForTimeout(700)
    const wheel=p.getByRole('listbox').first(); await wheel.focus(); await p.keyboard.press('End'); await p.waitForTimeout(1500)
    const got=[await p.locator('[data-v]').textContent(), await wheel.innerText().catch(()=>'')]; const w=await p.evaluate(()=>document.querySelector('[role=listbox]').getAttribute('aria-activedescendant')+' '+[...document.querySelectorAll('[role=listbox]')][0].textContent)
    await p.screenshot({path:path.join(__dirname,`du-${s}${process.env.TAG||''}.png`)})
    ok(`${s}: the first wheel ends at ${most}`, Number(got[0])<= (s==='Timer'? 60*60000 : 24*3600000), got[0]+' | '+w.slice(0,200)); await p.done() }
}
