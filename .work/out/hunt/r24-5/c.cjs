const S=__dirname+'/'
module.exports = async ({ open, ok, settle:w }) => {
  for(const [d,nogl] of [['Clear',false],['NoBusy',true],['InDialog',true],['Busy',true]]){ const p=await open('c/'+d,{nogl,height:600}); const s=p.getByRole('button',{name:'Save',exact:true}); await s.click(); await w(p,700)
    await p.locator('#who').fill('Ada'); await p.locator('input[inputmode=numeric]').first().click(); await p.keyboard.type('42424242424242421230123'); await w(p,700); await s.click(); await w(p,2500); console.log(d,nogl,await p.locator('form').evaluate(f=>f.offsetHeight),await p.evaluate(()=>[...document.querySelectorAll('[data-field-error],[role=alert],[data-slot=field-error]')].map(e=>e.textContent+e.offsetHeight).join()), await p.locator('#who').evaluate(e=>e.getAttribute('aria-describedby')+' '+[...e.attributes].filter(a=>/data-/.test(a.name)).map(a=>a.name).join())); await p.screenshot({path:S+`clear-${d}1.png`}); await p.done() }
}
