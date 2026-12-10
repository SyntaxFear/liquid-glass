process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  for (const [d,sel,n] of [['glass-select-basic','[data-stage] button','h1'],['glass-time-picker-columns','[data-time-field] button','h2']]) {
    const p=await open(d,{theme:'dark',width:620,height:480}); await p.locator(sel).first().click(); await p.waitForTimeout(3000); await p.evaluate(()=>{document.documentElement.dataset.theme='light';document.documentElement.classList.remove('dark')}); 
    for(const [t,k] of [[3000,'a'],[9000,'b']]){await p.waitForTimeout(t); await p.screenshot({path:D+n+k+'.png'}); console.log(n,k)} await p.mouse.move(300,300); await p.mouse.wheel(0,40); await p.waitForTimeout(2500); await p.screenshot({path:D+n+'c.png'}); await p.close()}
}
