const fs=require('fs'),O=__dirname+'/',L=require('./mylib.cjs')
const P={'data-table':['basic','detail','long','server'],filters:['basic','fields','views'],item:['basic','card','sizes'],'description-list':['basic','columns','edit'],timeline:['basic','days','row','sides'],'sortable-list':['basic','grid','group'],kanban:['basic','cards'],chart:['basic','bars','parts','range'],stat:['basic','glass','sizes'],'number-ticker':['basic','formats','until'],card:['basic','widgets'],avatar:['basic','glass','sizes'],'avatar-group':['basic','more'],chip:['basic','removable','tones']}
const only=(process.env.K||'').split(','), dark=process.env.D
module.exports = async ({ open, ok, browser }) => {
  const list=[]
  for (const k of only) { const p=await open(P[k].map(d=>`glass-${k}-${d}`).join(), dark?{theme:'dark',phone:true}:{height:900}); 
    // walk down, so that what waits for being seen is there
    const h=await p.evaluate(()=>document.documentElement.scrollHeight); for(let y=0;y<h;y+=600){await p.evaluate((y)=>scrollTo(0,y),y);await p.waitForTimeout(350)}
    await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(500)
    const w=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]); ok('no sideways '+k,w[0]<=w[1],w.join())
    const f=O+`p-${k}${dark?'-d':''}.png`; await p.screenshot({path:f,fullPage:true}); list.push([k,f]); await p.context().close() }
  await L.montage(browser,O+`sheet-${process.env.N}.png`,only.length,dark?390:560,list)
}
