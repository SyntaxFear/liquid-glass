const {run}=require('./h.cjs')
run(async({each})=>{
 await each('glass-tabs-vertical',[{gl:true},{}],async(h,q)=>{const b=await h.p.evaluate(()=>[...document.querySelectorAll('[role=radio],[role=tab]')].map(e=>{const r=e.getBoundingClientRect();return[e.innerText,r.x|0,r.y|0,r.width|0,r.height|0,e.getAttribute('aria-checked')]}));console.log(b);await h.drag({x:b[0][1]+40,y:b[0][2]+b[0][4]/2},0,3*b[0][4],{hold:200,steps:20,dt:40});await h.wait(600);console.log(await h.txt())})
 await each('glass-breadcrumb-fold',{},async h=>{await h.shot('bc0');await h.r('slider').focus();await h.keys('End');await h.wait(600);await h.shot('bc1');console.log(await h.p.evaluate(()=>[...document.querySelectorAll('nav')].map(n=>[n.clientWidth,[...n.querySelectorAll('li')].map(l=>l.innerText+':'+(l.getBoundingClientRect().width|0)).join()])))})
})
