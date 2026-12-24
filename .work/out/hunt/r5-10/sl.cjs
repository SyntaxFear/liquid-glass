const S=require('./site.cjs');S.run(async({ctx,url})=>{
for(const [n,o] of [['phL',{theme:'light',phone:true}],['phD',{theme:'dark',phone:true}],['dkL',{theme:'light'}]]){const c=await ctx(o);const p=await c.newPage();await p.goto(url+'/');const b=await p.locator('[data-sweep-keep]').first().boundingBox();const clip=o.phone?{x:0,y:b.y,width:390,height:b.height}:{x:b.x,y:b.y,width:b.width,height:b.height};
for(const t of [1500,2500,4000,6000]){await p.waitForTimeout(t);const f=`sl-${n}-${t}.png`;await p.screenshot({path:f,clip})}
if(o.phone){await p.evaluate(()=>scrollTo(0,1700));await p.waitForTimeout(700);const q=await p.locator('header.sticky button:visible').first().boundingBox();await p.touchscreen.tap(q.x+q.width/2,q.y+q.height/2);for(let i=0;i<12;i++){await p.waitForTimeout(600);console.log(n,i,await p.evaluate(()=>[scrollY,document.documentElement.scrollHeight,document.documentElement.dataset.theme].join()))}
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(3000);await p.screenshot({path:`sl-${n}-after.png`,clip})}
await c.close()}})
