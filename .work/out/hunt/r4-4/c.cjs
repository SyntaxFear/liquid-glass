const T=process.argv[2]+(process.env.PATCH?'-patched':''),F=process.env.FAQ
module.exports=async({open})=>{const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)
 let p=await open('faq',{phone:true,deviceScaleFactor:1,theme:'dark'});await p.waitForTimeout(500);console.log(T,'faq 390 page over',await over(p),await p.evaluate(()=>[...document.querySelectorAll('h3 button,button')].map(b=>Math.round(b.getBoundingClientRect().right)).join()));await p.screenshot({path:__dirname+`/faq-${T}.png`});await p.context().close()
 if(F)return
 for(const w of [390,600,768]){p=await open('head',{width:w,height:300,theme:'dark'});await p.waitForTimeout(500);console.log(T,'head',w,'over',await over(p),await p.evaluate(()=>{const n=document.querySelector('nav[data-glass-host],[data-glass-host]').getBoundingClientRect();return Math.round(n.left)+'-'+Math.round(n.right)}));await p.screenshot({path:__dirname+`/head-${w}-${T}.png`});await p.context().close()}
}
