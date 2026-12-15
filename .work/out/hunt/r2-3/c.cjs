const {go}=require('./h.cjs')
const n=(o)=>({theme:'dark',nogl:true,phone:true,...o}), W=(p,t=600)=>p.waitForTimeout(t)
const tag=process.env.TAG||'main'
module.exports=go(async run=>{
 const sub=(trig,row,name)=>async(p,s,l)=>{const b=typeof trig==='string'?p.locator(trig).first():trig(p);await b.scrollIntoViewIfNeeded();await b.tap();await W(p);await l('open');for(const r of row){await p.getByRole('menuitem',{name:r}).tap();await W(p);await l(r);await s(`ph-${tag}-${name}-${r}`)}}
 await run('menu','glass-menu-basic',n(),sub('[data-stage] button',['Move to'],'menu'))
 await run('menu rtl','glass-menu-basic',n({dir:'rtl'}),sub('[data-stage] button',['Move to'],'menurtl'))
 if(tag!=='old'){
 await run('ctx','glass-context-menu-basic',n(),async(p,s,l)=>{const c=await p.locator('[role=group]').first().boundingBox();await p.mouse.click(c.x+c.width/2,c.y+60,{button:'right'});await W(p);await l('open');await p.getByRole('menuitem',{name:'Move to'}).tap();await W(p);await l('sub');await s('ph-ctx')})
 await run('bar fold','glass-menubar-fold',n(),async(p,s,l)=>{await s('ph-barfold0');const b=p.locator('[data-stage] button[aria-haspopup]').first();await b.tap();await W(p);await l('open');const r=p.getByRole('menuitem');for(let i=0;i<await r.count()&&i<4;i++){await r.nth(i).tap();await W(p);await l('row'+i);await s('ph-barfold-'+i)}})
 await run('bar basic','glass-menubar-basic',n(),async(p,s,l)=>{await p.getByRole('menuitem',{name:'File'}).tap();await W(p);await l('open');await p.getByRole('menuitem',{name:'Open recent'}).tap();await W(p);await l('sub');await s('ph-bar-sub')})
 await run('crumb','glass-breadcrumb-basic',n(),async(p,s,l)=>{await s('ph-crumb');const b=p.locator('[data-stage] button').first();if(await b.count()){await b.tap();await W(p);await l('open');await s('ph-crumb-open')}})
 await run('toolbar','glass-toolbar-basic',n(),async(p,s,l)=>{await s('ph-toolbar');const b=p.locator('[data-stage] button[aria-haspopup=menu]').last();await b.tap();await W(p);await l('open');await s('ph-toolbar-open')})
 }
})
