module.exports=async({open})=>{
  const cost=async(p,fn)=>{const c=await p.context().newCDPSession(p);await c.send('Performance.enable');const g=async()=>Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));const a=await g();await fn();const b=await g();await c.detach();return['TaskDuration','ScriptDuration','RecalcStyleDuration','LayoutDuration'].map(k=>k[0]+' '+Math.round((b[k]-a[k])*1000)).join(' ')}
  for(const nogl of [true,false]){
    let p=await open('Form',{nogl,width:900,wait:nogl?1500:9000}),i=p.locator('input').first();await i.click();await p.waitForTimeout(800)
    console.log(nogl?'plain':'glass','form: 40 letters, ms:',await cost(p,async()=>{await i.pressSequentially('abcdefghij'.repeat(4),{delay:30});await p.waitForTimeout(300)}),'kept',(await i.inputValue()).length);await p.context().close()
    p=await open('Rows',{nogl,width:900,wait:nogl?1500:12000});i=p.locator('#q');console.log('  rows: one switch:',await cost(p,async()=>{await p.getByRole('switch').first().click();await p.waitForTimeout(700)}))
    console.log('  rows: filter "row 5" and back:',await cost(p,async()=>{await i.pressSequentially('row 5',{delay:60});for(let k=0;k<5;k++){await p.keyboard.press('Backspace');await p.waitForTimeout(60)}await p.waitForTimeout(1000)}),'rows',await p.locator('li').count())
    console.log('  rows: gone and back x5:',await cost(p,async()=>{for(let k=0;k<10;k++){await p.locator('#flip').click();await p.waitForTimeout(80)}await p.waitForTimeout(1000)}))
    await p.context().close()
  }
  const p=await open('Doors',{nogl:true}),c=await p.context().newCDPSession(p);await c.send('Performance.enable');const m=async()=>{for(let i=0;i<3;i++)await c.send('HeapProfiler.collectGarbage');const r=Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));return r.Nodes+' nodes '+r.JSEventListeners+' listeners '+(r.JSHeapUsedSize/1e6).toFixed(2)+' MB '}
  for(let k=0;k<200;k++){const b=p.getByRole(k%3===2?'combobox':'button').nth(k%3===1?1:0);const t=Date.now();await b.click();await p.waitForTimeout(k%2?60:220);await p.keyboard.press('Escape');await p.waitForTimeout(260);if(k===19||k===109||k===199)console.log('  doors',k+1,await m(),'body',await p.evaluate(()=>document.body.children.length+' open '+document.querySelectorAll('[aria-expanded=true]').length+' style '+(document.documentElement.getAttribute('style')??'')))}
}
