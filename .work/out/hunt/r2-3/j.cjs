const {go}=require('./h.cjs')
const n=(o)=>({theme:'dark',width:760,height:460,...o}), W=(p,t=900)=>p.waitForTimeout(t)
const flip=p=>p.evaluate(()=>{const c=document.documentElement;c.dataset.theme=c.dataset.theme==='dark'?'light':'dark'})
module.exports=go(async run=>{
 for(const [k,id,q] of [['nav','glass-navigation-menu-basic','[data-stage] button[aria-expanded] >> nth=1'],['menu','glass-menu-basic','[data-stage] button'],['drop','glass-dropdown-menu-basic','[data-stage] button']].filter(x=>!process.env.K||process.env.K===x[0])){
  await run(k,id,n(),async(p,s)=>{await p.locator(q).first().click();await W(p,1500);await flip(p);await W(p,800);await s('j-'+k+'-800');await W(p,3500);await s('j-'+k+'-4300');await p.keyboard.press('Escape');await W(p,1200);await p.locator(q).first().click();await W(p,1800);await s('j-'+k+'-again');await flip(p);await W(p,4000);await s('j-'+k+'-dark')})}
})
