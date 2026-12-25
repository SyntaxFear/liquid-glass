module.exports=async({open,ok,browser})=>{
 const o={deviceScaleFactor:1,theme:'dark'}
 let p=await open('cells&c=block&only=acc3,carmany,tabs5,tabslong,nav4,step6long,toolplain,page9999',{...o,width:390,height:844});await p.waitForTimeout(800);await p.screenshot({path:__dirname+'/b1.png',fullPage:true})
 for(const [w,c] of [[390,'flex'],[390,'center'],[390,'flexcol']]){p=await open(`cells&c=${c}&only=nav4,menubar5,crumb5,scrollh,toolplain,tocpill,sepword,page12`,{...o,width:w,height:844,theme:'light'});await p.waitForTimeout(800);await p.screenshot({path:__dirname+`/b-${c}.png`})}
 for(const n of [8,12,15,24])for(const w of [320,390]){p=await open(`many&n=${n}`,{nogl:true,width:w});console.log('carousel',n,'slides at',w,'page over',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),await p.evaluate(()=>[...document.querySelectorAll('[data-glass-carousel-dot]')].map(e=>Math.round(e.getBoundingClientRect().right)).pop()));await p.context().close()}
}
