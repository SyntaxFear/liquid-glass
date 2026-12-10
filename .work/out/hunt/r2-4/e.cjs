const W=(process.env.W).split(',')
module.exports=async({open,ok})=>{
 const p=await open('long',{theme:'dark',width:640,height:460}); p.setDefaultTimeout(15000); await p.evaluate(()=>{location.hash='words'});await p.reload();await p.waitForTimeout(2500)
 const set=async t=>{await p.evaluate(t=>{document.documentElement.dataset.theme=t},t);await p.emulateMedia({colorScheme:t})}
 for(const n of W){const t0=Date.now()
  const b=n==='Ana'?p.getByText('Ana',{exact:true}):p.getByRole('button',{name:n,exact:true}).first()
  const go=async()=>{ if(n==='Tip'||n==='Ana')await b.hover();else await b.click();await p.waitForTimeout(1700)}
  const shut=async()=>{ if(n==='Window')await p.getByRole('dialog').getByRole('button',{name:/^close/i}).click().catch(()=>{});await p.mouse.move(1,459);if(n!=='Toast')await p.keyboard.press('Escape');else await p.waitForTimeout(200);await p.waitForTimeout(900)}
  await set('dark');await p.waitForTimeout(500);await go();await p.screenshot({path:`e-${n}-1dark.png`});await set('light');await p.waitForTimeout(1500);await p.screenshot({path:`e-${n}-2dark-to-light.png`});await shut();await go();await p.screenshot({path:`e-${n}-3light.png`});await set('dark');await p.waitForTimeout(1500);await p.screenshot({path:`e-${n}-4light-to-dark.png`});await shut();console.log(n,Date.now()-t0)
 }}
