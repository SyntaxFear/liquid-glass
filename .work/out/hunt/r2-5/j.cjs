module.exports = async ({ open }) => { const D=__dirname+'/'
 for(const [d,sel,n] of [['glass-select-basic','[data-stage] button','j1'],['glass-date-picker-basic','[data-date-field] button','j2']]){
 const p=await open(d,{theme:'dark',width:620,height:480}); await p.locator(sel).first().click(); await p.waitForTimeout(3000); await p.evaluate(()=>{document.documentElement.dataset.theme='light';document.documentElement.classList.remove('dark')}); await p.waitForTimeout(8000); await p.screenshot({path:D+n+'.png'}); 
 console.log(n, await p.evaluate(()=>getComputedStyle(document.querySelector('[data-stage]')).transition)); await p.close()} }
