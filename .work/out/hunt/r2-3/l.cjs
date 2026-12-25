const {go}=require('./h.cjs')
const W=(p,t=900)=>p.waitForTimeout(t)
module.exports=go(async run=>{
  await run('theme row','glass-menu-options',{theme:'dark',width:760,height:560},async(p,s)=>{await p.evaluate(()=>document.addEventListener('click',e=>{if(e.target.closest?.('[role=menuitemradio],[role=menuitemcheckbox]')){const c=document.documentElement;c.dataset.theme=c.dataset.theme==='dark'?'light':'dark'}}))
  await p.locator('[data-stage] button').first().click();await W(p,7000);await p.getByRole('menuitemradio',{name:'Size'}).click();await W(p,600);await s('l-1');await W(p,5000);await s('l-2');await p.getByRole('menuitemradio',{name:'Name'}).click();await W(p,6000);await s('l-3')})
})
