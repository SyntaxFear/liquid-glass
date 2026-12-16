const {run}=require('./h.cjs')
run(async({each})=>{
 if(process.env.SITE!=='patched')await each('glass-lightbox-actions',{phone:true},async(h,q)=>{h.p.on('download',d=>console.log('DL',d.suggestedFilename()));await h.press(h.p.locator('[data-stage] button').nth(2),1300);const m={x:195,y:400};for(let i=0;i<2;i++){await h.drag(m,-220,0,{steps:8});await h.wait(900);const a=h.p.locator('a[download]');console.log(await a.count(),await a.first().evaluate(e=>[e.download,e.checkVisibility({opacityProperty:true}),getComputedStyle(e.parentElement).pointerEvents]));await h.press(a.first(),900)}})
})
