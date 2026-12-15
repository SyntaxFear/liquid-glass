process.env.BARS='1'
const D=__dirname+'/'
const L=[['glass-combobox-basic','input'],['glass-multi-select-basic','input'],['glass-select-search','button'],['glass-phone-input-basic','button'],['glass-tags-input-suggestions','input'],['glass-time-picker-basic','button'],['glass-date-picker-time','button'],['glass-date-range-picker-basic','button']]
module.exports = async ({ open }) => {
 for(const [id,s] of L.slice(+process.env.A,+process.env.B)) try{const p=await open(id,{theme:'dark',height:700});p.setDefaultTimeout(8000)
  await p.locator('[data-stage] '+s+':visible').first().click(); if(id.includes('tags'))await p.keyboard.type('a'); await p.waitForTimeout(3500); await p.screenshot({path:D+'o-'+id+'-1.png'})
  await p.evaluate(()=>document.documentElement.dataset.theme='light'); await p.waitForTimeout(2500); await p.screenshot({path:D+'o-'+id+'-2.png'}); console.log(id); await p.context().close()}catch(e){console.log('ERR',id,e.message.slice(0,200))}
}
