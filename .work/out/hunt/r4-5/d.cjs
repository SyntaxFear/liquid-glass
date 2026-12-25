const D=__dirname+'/',T=process.env.TREE||'main'
module.exports=async({open})=>{ for(const [s,ph] of [['boards'],['two'],['two',1]]){const p=await open('s:2:'+s,{theme:'dark',...(ph?{phone:true}:{width:900,height:900})});await p.waitForTimeout(500)
 const m=()=>p.evaluate(()=>'page '+document.documentElement.scrollWidth+'\n'+[...document.querySelectorAll('[data-b]')].map(b=>b.dataset.b+': box '+Math.round(b.offsetWidth)+' '+[...b.children].map(c=>{const r=c.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)}).join(' ')).join('\n'));
 console.log(s,ph||'',await m()); await p.screenshot({path:D+`d-${T}-${s}${ph?'-ph':''}.png`,fullPage:true})
 if(s==='two'){await p.addStyleTag({content:'[data-b]>*{min-width:0}'});await p.waitForTimeout(500);console.log('min-w-0',await m());await p.screenshot({path:D+`d-${T}-${s}${ph?'-ph':''}-fixed.png`,fullPage:true})} await p.context().close()} }
