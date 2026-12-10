const b=(p,n)=>p.getByRole('button',{name:n,exact:true})
module.exports = async ({ open, ok }) => {
  const p = await open('head',{theme:'dark',nogl:true,height:700}); p.setDefaultTimeout(8000)
  const ae=()=>p.evaluate(()=>{const e=document.activeElement;return e.outerHTML.slice(0,140)+' :: open='+[...document.querySelectorAll('[role=dialog]')].map(e=>e.dataset.slot+e.hasAttribute('data-open'))})
  await b(p,'Sheet').click(); await p.waitForTimeout(900); for(let i=0;i<4;i++){console.log(await ae()); await p.keyboard.press('Tab')} await p.keyboard.press('Escape'); await p.waitForTimeout(800); console.log('after esc',await ae())
}
