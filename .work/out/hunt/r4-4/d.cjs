module.exports=async({open,ok})=>{const S=(p,n,o)=>p.screenshot({path:__dirname+`/d-${n}.png`,...o})
 const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)
 for(const [m,w,theme,dir] of [['two',1000,'light','ltr'],['one',1440,'dark','ltr'],['one',820,'light','rtl'],['glass',1200,'dark','rtl'],['one',320,'dark','ltr']]){
 const p=await open('dash&m='+m,{width:w,height:m==='two'?1500:900,theme,dir,deviceScaleFactor:1});await p.waitForTimeout(1500);console.log(m,w,theme,dir,'over',await over(p));await S(p,`${m}-${w}-${dir}`);
 await p.context().close()}
}
