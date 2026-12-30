module.exports=async({open,ok,settle})=>{
 let p=await open('ex-map-3/default',{theme:'dark',nogl:!!process.env.NOGL}); await settle(p,1500); await p.getByRole('option',{name:/Mill/}).click(); await settle(p,4000); await p.screenshot({path:__dirname+'/m1.png'}); const r=await p.evaluate(()=>{const e=document.querySelector('[data-mark=pier]').getBoundingClientRect();const t=document.elementFromPoint(e.x+22,e.y+22);return[e.x,e.y,t?.outerHTML.slice(0,200)]}); console.log(JSON.stringify(r)); await p.done()
 p=await open('ex-map-1/default',{}); await p.getByRole('button',{name:'Market Hall'}).click(); await settle(p,2500); await p.screenshot({path:__dirname+'/m2.png'}); await p.done()
 p=await open('ex-map-4/default',{nogl:true,width:390,theme:'dark'}); await p.screenshot({path:__dirname+'/m3.png'}); await p.done()
}
