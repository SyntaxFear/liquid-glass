const S=__dirname+'/',B='table >> xpath=../..'
module.exports=async({open})=>{
 const shot=(p,n)=>p.locator('main').screenshot({path:S+n+'.png'})
 for(const theme of ['light','dark']){
  let p=await open('zz-table',{theme,deviceScaleFactor:1.5,height:900})
  await shot(p,'bare0-'+theme)
  for(let i=0;i<2;i++) await p.locator(B).nth(i).evaluate(e=>e.scrollTo(130,410)); await p.waitForTimeout(600); await shot(p,'bare1-'+theme); await p.context().close()
  p=await open('glass-table-basic',{theme,deviceScaleFactor:2,width:760}); await shot(p,'tb0-'+theme); await p.locator(B).evaluate(e=>e.scrollTo(0,75)); await p.waitForTimeout(500); await shot(p,'tb1-'+theme); await p.context().close()
  p=await open('glass-data-table-long',{theme,deviceScaleFactor:2,width:760}); await p.locator(B).evaluate(e=>e.scrollTo(90,410)); await p.waitForTimeout(500); await p.locator('tbody input').nth(16).click({force:true}); await p.waitForTimeout(700); await shot(p,'long1-'+theme); await p.context().close()
  p=await open('glass-table-columns',{theme,phone:true}); await shot(p,'col0-'+theme); await p.locator(B).evaluate(e=>e.scrollTo(120,0)); await p.waitForTimeout(500); await shot(p,'col1-'+theme); await p.context().close()
  p=await open('glass-table-stack',{theme,phone:true}); await shot(p,'stack-'+theme); await p.context().close()
 }
}
