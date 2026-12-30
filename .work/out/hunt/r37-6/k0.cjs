module.exports = async ({ open, ok, settle }) => {
  let p = await open('app/AtHome', { width:1200, height:900, nogl:true }); let L=require('./lib.js')(p,ok,settle)
  for (const two of [true,false]) {
  if(two) await p.evaluate(()=>window.pay('€3.20')); else await p.evaluate(()=>window.pay(null)); await settle(p,600); await p.evaluate(()=>window.ring()); await settle(p,1200)
  console.log(await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent==='Answer');const o=[];for(let e=b;e&&e!==document.documentElement;e=e.parentElement)o.push(e.tagName+'#'+e.id+[...e.attributes].filter(a=>/inert|popover|role|tabindex|data-slot|aria-/.test(a.name)).map(a=>` ${a.name}=${a.value}`).join(''));return o.join('\n  ')}))
  await p.evaluate(()=>{document.activeElement.blur();scrollTo(0,0)}); const s=[]; for(let i=0;i<14;i++){await p.keyboard.press('Tab');await settle(p,80);s.push(await L.focus())} console.log(s.join('\n   '))
  await p.getByRole('button',{name:'Decline'}).click(); await settle(p,900)
  }
  await p.done()
}
