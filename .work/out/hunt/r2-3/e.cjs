const {go}=require('./h.cjs')
const n=(o)=>({theme:'dark',width:760,height:560,...o}), W=(p,t=900)=>p.waitForTimeout(t)
const flip=p=>p.evaluate(()=>{const c=document.documentElement;c.dataset.theme=c.dataset.theme==='dark'?'light':'dark'})
module.exports=go(async run=>{
 const part=process.env.PART
 if(part==='1'){ if(0){
 await run('navbar','glass-navbar-basic',n({width:900}),async(p,s,l)=>{await s('e-navbar');await flip(p);await W(p);await s('e-navbar-flip')})
 await run('toolbar','glass-toolbar-fold',n(),async(p,s,l)=>{await s('e-tbfold');const b=p.locator('[data-stage] button[aria-haspopup=menu]').locator('visible=true').last();await b.click();await W(p,1300);await l('open');await s('e-tbfold-open');await flip(p);await W(p);await s('e-tbfold-flip')})
 await run('fab','glass-floating-action-button-basic',n(),async(p,s,l)=>{await p.locator('[data-stage] button').last().click();await W(p,1500);await l('open');await s('e-fab');await flip(p);await W(p);await s('e-fab-flip')})
 } await run('action','glass-action-bar-basic',n(),async(p,s,l)=>{await s('e-act');await p.getByRole('button',{name:'Move'}).click();await W(p,1300);await l('open');await s('e-act-open')})
 }
 if(part==='2'){
 if(0) await run('tocpill','glass-table-of-contents-pill',n(),async(p,s,l)=>{await s('e-toc');await p.locator('[data-stage] button').last().click();await W(p,1300);await l('open');await s('e-toc-open');await flip(p);await W(p);await s('e-toc-flip')})
 if(0) await run('command','glass-command-basic',n(),async(p,s,l)=>{await s('e-cmd');await l('cmd')})
 await run('tabbar','glass-tab-bar-basic',n(),async(p,s,l)=>{await s('e-tabbar');await p.getByRole('tab').nth(2).click();await W(p,1300);await s('e-tabbar2')})
 await run('pag','glass-pagination-basic',n(),async(p,s,l)=>{await s('e-pag')})
 await run('step','glass-stepper-basic',n(),async(p,s,l)=>{await s('e-step')})
 }
 if(part==='3'){
 await run('crumb','glass-breadcrumb-glass',n(),async(p,s,l)=>{await s('e-crumb');const b=p.locator('[data-stage] button[aria-haspopup=menu]').first();await b.click();await W(p,1300);await l('o');await s('e-crumb-open')})
 await run('nav','glass-navigation-menu-basic',n(),async(p,s,l)=>{await p.locator('[data-stage] button[aria-expanded]').nth(1).click();await W(p,1300);await s('e-nav');await flip(p);await W(p);await s('e-nav-flip')})
 await run('side','glass-sidebar-basic',n({width:900}),async(p,s,l)=>{await p.locator('[data-stage] button[aria-label="Toggle sidebar"]').first().click();await W(p,1300);await s('e-side-fold')})
 await run('tbbasic','glass-toolbar-basic',n({width:900}),async(p,s,l)=>{await s('e-tb')})
 }
})
