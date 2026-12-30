module.exports = async ({ open, ok, settle }) => {
  const p=await open('app/AtHome',{width:1200,height:900,timeout:40000}); if(!process.env.ONE) await p.evaluate(()=>{window.pay('€42.10')}); await settle(p,1200); await p.evaluate(()=>window.ring()); await settle(p,2500)
  if(process.env.SHOT) await p.screenshot({path:__dirname+'/i-0.png'})
  await p.getByRole('button',{name:'Answer'}).click(); const t=Date.now()
  for(let i=1;i<=7;i++){ await settle(p,350); const at=Date.now()-t; await p.screenshot({path:`${__dirname}/i-${i}.png`,clip:{x:400,y:70,width:400,height:120}}); console.log(i,at,Date.now()-t, JSON.stringify(await p.evaluate(()=>{const pill=document.querySelector('[aria-label="Live activities"] button[data-slot=popover-trigger]');const o=[];for(let e=pill.querySelector('[dir=auto]');e&&e.getAttribute('aria-label')!=='Live activities';e=e.parentElement){const s=getComputedStyle(e);if(s.opacity!=='1'||s.visibility!=='visible'||s.filter!=='none')o.push([e.tagName,s.opacity,s.visibility,s.filter])}return [pill.innerText.replace(/\n/g,' '),o,pill.className.length]}))) }
  await p.done()
}
