module.exports=async({open})=>{const go=async(o,c,side,x={})=>{const p=await open(`s:2:over&o=${o}&cls=${encodeURIComponent(c)}${side?'&side='+side:''}`,{nogl:true,theme:'dark',height:900,...x});await p.waitForTimeout(300);console.log(o,side||'',JSON.stringify(c),x.phone?'phone':'',await p.evaluate(()=>[...document.querySelectorAll('[data-x]')].map(e=>{const s=getComputedStyle(e);return Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+' r'+s.borderRadius.split(' ')[0]+' p'+s.padding}).join(' | ')));await p.context().close()}
 if(process.env.P==='1')for(const o of ['dialog','popover','tooltip','hover'])for(const c of ['','w-60','max-w-40','rounded-xl p-8'])await go(o,c);if(process.env.P==='1')return

 for(const s of ['bottom','right'])for(const c of ['','w-60','rounded-xl p-8'])await go('sheet',c,s)
 await go('sheet','',0,{phone:true}); await go('small','')}
