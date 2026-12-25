const S=__dirname+'/',B='table >> xpath=../..'
module.exports=async({open,browser})=>{const L=require('../../tools/lib.cjs'),pics=[]
 for(const theme of ['light','dark']){const p=await open('zz-table',{theme,deviceScaleFactor:2,height:900});for(let i=0;i<2;i++)await p.locator(B).nth(i).evaluate(e=>e.scrollTo(130,410));await p.waitForTimeout(1200)
 const X='[class*="flex-col"][class*="overflow-clip"][class*="rounded-[inherit]"]'
 for(const[n,c]of [['now','/**/'],['radius','R'],['cover35','R '+`${X} span,${X} th::after,${X} td::after{--cover:35%!important}`]]){const h=await p.addStyleTag({content:c.replace('R',`${X}>span{inset-block:0!important;margin:0!important;width:32px!important;border-radius:0 20px 20px 0} ${X}>div>div>span{overflow:visible!important} ${X}>div>div>span>span{inset:0!important;border-radius:20px 20px 0 0} thead th:first-child::after{inset:0!important;clip-path:none!important;background-size:1px 100%,100% 1px,auto!important;background-position:100% 0,0 100%,0 0!important;border-radius:20px 0 0 0}`)});await p.waitForTimeout(500);const f=S+`k-${n}-${theme}.png`;await p.screenshot({path:f});pics.push([n+theme,f]);await h.evaluate(e=>e.remove())}
 await p.context().close()}
 await L.montage(browser,S+'K.png',3,720,pics)}
