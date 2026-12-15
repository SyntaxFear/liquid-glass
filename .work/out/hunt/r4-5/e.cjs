const D=__dirname+'/'
module.exports=async({open})=>{
 let p=await open('s:2:boards',{nogl:true,theme:'dark',width:900,height:900})
 const m=()=>p.evaluate(()=>[...document.querySelectorAll('[data-b]')].map(b=>b.dataset.b+': '+[...b.children].map(c=>{const r=c.getBoundingClientRect();const ul=c.querySelector('ul,[role=grid]');return Math.round(r.width)+'x'+Math.round(r.height)+(ul?'('+Math.round(ul.getBoundingClientRect().height)+')':'')}).join(' ')).join('\n'))
 await p.addStyleTag({content:'.max-h-96{height:30rem}[data-b] > .flex-1{contain:size;contain-intrinsic-height:30rem;min-height:0}'}); await p.waitForTimeout(500); console.log('repair',await m()); await p.screenshot({path:D+'e-boards-fixed.png',fullPage:true}); await p.context().close()
 // live
 p=await open('s:2:live',{nogl:true,theme:'dark',width:900,height:1500}); for(let i=0;i<12;i++){await p.evaluate(()=>go()); await p.waitForTimeout(i<6?120:900); if(i>7)await p.screenshot({path:D+`e-live${i}.png`})} const v=await p.evaluate(()=>document.body.innerText.slice(0,400)); console.log(v.replace(/\n/g,' ')); await p.context().close()
 // reel & date typing
 p=await open('glass-date-reel-basic',{nogl:true,theme:'dark',width:900,height:900}); const val=()=>p.evaluate(()=>[...document.querySelectorAll('[role=group] input[data-type]')].map(i=>i.dataset.type+'='+i.value).join(' ')); console.log('reel',await val());
 for(const t of ['1430','14:30','0030','930','2130','21:45','1200','0905','12:15p']){ await p.locator('input[data-type=hour]').first().focus(); await p.keyboard.type(t,{delay:60}); await p.waitForTimeout(600); console.log(t,await val()) } await p.screenshot({path:D+'e-reel.png'}); await p.context().close()
 // item menu
 p=await open('glass-item-card',{nogl:true,theme:'dark',width:900,height:900}); await p.context().close()
}
