const path=require('path')
module.exports=async({open,ok})=>{for(const [t,m] of (process.env.LONG?[['light','']]:[['dark',''],['light','&m=1']])){const p=await open('late/L'+(m?m:'&x=1'),{theme:t,width:420,height:320,wait:1100,timeout:25000}); const n=()=>p.evaluate(()=>document.querySelectorAll('[role=dialog],[role=menu]').length)
 const go=async()=>{await p.getByRole('button',{name:'Open',exact:true}).click(); await p.waitForTimeout(2500); await p.keyboard.press('Escape'); await p.waitForTimeout(5000)}
 await go(); ok(`${t}${m} 5 s after Escape it is gone`,await n()===0,String(await n())); await p.screenshot({path:path.join(__dirname,`late-${t}${m?'m':''}.png`)})
 await p.getByRole('button',{name:/Pressed/}).click(); ok('the page under it takes a press',await p.getByText('Pressed 1').count()===1)
 if(!m){await p.getByRole('button',{name:'Open',exact:true}).click(); await p.waitForTimeout(2500); ok('opens again, and its skeleton runs',await p.evaluate(()=>[...document.querySelectorAll('[role=dialog]')].at(-1)?.hasAttribute('data-open')&&document.querySelector('[role=dialog]').getAnimations({subtree:true}).some(a=>a.effect.getComputedTiming().endTime===Infinity&&a.playState==='running'))); await p.keyboard.press('Escape')}
 if(process.env.LONG&&t==='light'&&!m){const s=Date.now(); while(await n()&&Date.now()-s<75000) await p.waitForTimeout(500); console.log('gone after',Math.round((Date.now()-s)/1000),'s')}
 await p.done(); if(process.env.LONG) return}}
