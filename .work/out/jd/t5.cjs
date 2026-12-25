const S=__dirname+'/',B='table >> xpath=../..',fs=require('fs')
module.exports=async({open,ok,browser})=>{
 const L=require('../../tools/lib.cjs'),pics=[]
 const shot=async(p,n)=>{const f=S+'s-'+n+'.png';await p.screenshot({path:f});pics.push([n,f])}
 const step=async(n,f)=>{try{await f()}catch(e){ok(n,false,e.message.slice(0,300))}}
 for(const theme of ['light','dark']){
  await step('item '+theme,async()=>{
   let p=await open('glass-item-basic',{theme,width:640,height:420,deviceScaleFactor:1.5})
   const row=p.locator('[data-glass-item-row]').nth(1)
   await row.hover();await p.waitForTimeout(500);await shot(p,'item-hover-'+theme)
   await p.mouse.down();await p.waitForTimeout(300);await shot(p,'item-press-'+theme);await p.mouse.up();await p.mouse.move(5,5);await p.waitForTimeout(500);await shot(p,'item-chosen-'+theme)
   await p.locator('[data-glass-item-more]').nth(2).click();await p.waitForTimeout(1200);await shot(p,'item-menu-'+theme)
   await p.keyboard.press('Escape');await p.waitForTimeout(600);await p.keyboard.press('Shift+Tab');await p.waitForTimeout(300);await shot(p,'item-focus-'+theme);await p.context().close()
  })
  await step('swipe '+theme,async()=>{
   const p=await open('glass-item-basic',{theme,phone:true})
   const c=await p.context().newCDPSession(p),r=await p.locator('[data-glass-item-row]').nth(1).boundingBox()
   const y=r.y+r.height/2;let x=r.x+r.width-30
   const t=(type,x)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]})
   await t('touchStart',x);for(let i=0;i<13;i++){x-=10;await t('touchMove',x)}await p.waitForTimeout(150);await shot(p,'swipe-mid-'+theme);for(let i=0;i<8;i++){x-=10;await t('touchMove',x);await p.waitForTimeout(20)}await p.waitForTimeout(150);await t('touchEnd');await p.waitForTimeout(700);await shot(p,'swipe-open-'+theme)
   x=r.x+r.width-240;await t('touchStart',x);for(let i=0;i<12;i++){x-=8;await t('touchMove',x)}await p.waitForTimeout(400);await shot(p,'swipe-full-'+theme);await t('touchEnd');await p.waitForTimeout(1000);console.log('rows',await p.locator('[data-glass-item-row]').count());await p.context().close()
  })
  await step('data '+theme,async()=>{
   let p=await open('glass-data-table-basic',{theme,width:760,height:620,deviceScaleFactor:1.5})
   await p.locator('tbody tr').nth(1).locator('input').click();await p.locator('tbody tr').nth(3).locator('input').click({modifiers:['Shift']});await p.waitForTimeout(900)
   await p.locator('thead button').first().click();await p.waitForTimeout(700);await shot(p,'data-chosen-'+theme)
   await p.locator('thead button').nth(1).hover();await p.locator('tbody tr').nth(5).hover();await p.waitForTimeout(300);await shot(p,'data-hover-'+theme);await p.context().close()
   p=await open('glass-data-table-detail',{theme,width:760,height:560,deviceScaleFactor:1.5});await p.locator('tbody button').nth(1).click();await p.waitForTimeout(600)
   const e=p.locator('[role=separator]').first(),b=await e.boundingBox();await p.mouse.move(b.x+b.width-1,b.y+20);await p.mouse.down();await p.mouse.move(b.x-70,b.y+20,{steps:5});await p.waitForTimeout(300);await shot(p,'data-pull-'+theme);await p.mouse.up();await p.context().close()
   p=await open('glass-data-table-server',{theme,width:760,height:560,deviceScaleFactor:1.5});await p.waitForTimeout(1500);await p.locator('thead button').first().click();await p.waitForTimeout(250);await shot(p,'data-pending-'+theme);await p.context().close()
  })
 }
 await L.montage(browser,S+'S1.png',3,640,pics.filter(([n])=>/^item/.test(n)));await L.montage(browser,S+'S2.png',6,340,pics.filter(([n])=>/^swipe/.test(n)));await L.montage(browser,S+'S3.png',2,800,pics.filter(([n])=>/^data/.test(n)))
}
