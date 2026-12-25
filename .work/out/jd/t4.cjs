const S=__dirname+'/',B='table >> xpath=../..'
module.exports=async({open,browser})=>{
 const L=require('../../tools/lib.cjs'),pics=[]
 const p=await open('zz-table',{deviceScaleFactor:2,height:900})
 for(let i=0;i<2;i++) await p.locator(B).nth(i).evaluate(e=>e.scrollTo(130,410)); await p.waitForTimeout(1500)
 const r2=await p.locator(B).nth(1).boundingBox()
 const F="X>div>div>span>span",Sd="X>span:last-child";const V={box:'X>div{border-radius:inherit}',boxgrid:'X>div,X>div>div{border-radius:inherit}',noiso:'X>div{isolation:auto}',nomaskside:'X>span{mask:none!important;-webkit-mask:none!important} td::after,th::after,X>div>div>span{display:none!important}',ownclip:'X>span{clip-path:inset(16px 16px 16px 0 round 0 20px 20px 0)} X>div>div>span>span{clip-path:inset(16px round 20px 20px 0 0)} thead th:first-child::after{clip-path:inset(16px 16px 16px 16px round 20px 0 0 0)!important}',panelauto:'[data-glass-panel],[data-glass-host]{isolation:auto!important}'}
 for(const[n,c]of Object.entries(V)){
  const h=await p.addStyleTag({content:c.replaceAll('X','[class*="flex-col"][class*="overflow-clip"][class*="rounded-[inherit]"]')}); await p.waitForTimeout(500)
  const f=S+'w-'+n+'.png'; await p.screenshot({path:f}); await h.evaluate(e=>e.remove())
  // corner test: compare px just outside rounded corner with page further out
  const q=await browser.newPage(); const d=await q.evaluate(async([u,x,y,w,hh])=>{const i=new Image;i.src=u;await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;const g=k.getContext('2d');g.drawImage(i,0,0);const P=(a,b)=>[...g.getImageData(a*2,b*2,1,1).data].slice(0,3).join();return {trIn:P(x+w-2,y+2),tlIn:P(x+2,y+2),tlOut:P(x-5,y+2),trOut:P(x+w+5,y+2),blIn:P(x+2,y+hh-2),blOut:P(x-5,y+hh-2)}},['data:image/png;base64,'+require('fs').readFileSync(f).toString('base64'),r2.x,r2.y,r2.width,r2.height]); await q.close(); console.log(n,JSON.stringify(d)); 
 }
}
