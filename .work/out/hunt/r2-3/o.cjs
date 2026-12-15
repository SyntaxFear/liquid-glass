const {go}=require('./h.cjs')
const W=(p,t=900)=>p.waitForTimeout(t)
module.exports=go(async run=>{
  await run('theme action closes','glass-dropdown-menu-basic',{theme:'light',width:560,height:420},async(p,s)=>{await p.evaluate(()=>document.addEventListener('click',e=>{if(e.target.closest?.('[role=menuitem]'))document.documentElement.dataset.theme='dark'}))
  await p.locator('[data-stage] button').first().click();await W(p,6000);await s('o-0');await p.getByRole('menuitem',{name:'Share'}).click({noWaitAfter:true});for(let i=1;i<6;i++)await s('o-'+i)})
  const n={theme:'dark',nogl:true,width:1000,height:640}
  await run('sidebar','glass-sidebar-basic',n,async(p,s,l)=>{const w=()=>p.evaluate(()=>{const e=document.querySelector('[data-stage] aside,[data-stage] nav')?.getBoundingClientRect();return Math.round(e?.width)});await p.keyboard.press('Control+b');await W(p);await l('ctrl b '+await w());await p.mouse.move(5,5);const r=p.locator('[data-stage] a:visible');console.log(await r.evaluateAll(x=>x.map(e=>e.innerText||e.getAttribute('aria-label'))));await r.nth(3).hover();await W(p);await s('o-side-tip');for(let i=0;i<9;i++){await p.keyboard.press('Tab')}await W(p);await l('tabbed');await s('o-side-tab');const b=p.locator('button[aria-label="Toggle sidebar"]').first();for(let i=0;i<5;i++){await b.click();await W(p,60)}await W(p);await s('o-side-5');const grp=p.getByRole('button',{name:/Routes|Office/});console.log(await grp.count())})
  await run('navbar','glass-navbar-bar',n,async(p,s,l)=>{await s('o-nb0');await p.mouse.move(500,300);await p.mouse.wheel(0,300);await W(p);await s('o-nb1');await p.mouse.wheel(0,-60);await W(p);await s('o-nb2')})
  await run('split','glass-split-button-remember',n,async(p,s,l)=>{await s('o-sp0');const b=p.locator('[data-stage] button[aria-haspopup]').first();await b.click();await W(p);await s('o-sp1');await p.keyboard.press('End');await p.keyboard.press('Enter');await W(p);await l('chosen');await s('o-sp2')})
})
