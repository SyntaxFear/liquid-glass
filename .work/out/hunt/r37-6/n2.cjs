module.exports = async ({ open, ok, settle }) => {
  let p=await open('app/AtHome',{width:1200,height:900,nogl:true}); let L=require('./lib.js')(p,ok,settle)
  await p.getByRole('button',{name:'Add a card'}).click(); await settle(p,800); await p.evaluate(()=>window.ring()); await settle(p,900); await p.screenshot({path:__dirname+'/n-a.png'})
  const i=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent==='Answer');const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return {x,y,hit:document.elementFromPoint(x,y)?.outerHTML.slice(0,140),inert:!!b.closest('[inert]')}}); console.log(JSON.stringify(i))
  await p.mouse.click(i.x,i.y); await settle(p,900); console.log('dialog', await p.evaluate(()=>[...document.querySelectorAll('dialog,[role=dialog]')].map(d=>d.getAttribute('aria-label')??d.innerText.slice(0,20))), (await p.locator('[aria-label="Live activities"]').innerText()).replace(/\n/g,' ')); await p.screenshot({path:__dirname+'/n-b.png'})
  await p.done()
}
