module.exports=async({open,ok})=>{const P=!!process.env.PATCH, t=P?'after':'before'
 const p=await open('over',{theme:'dark',nogl:true,width:1000,height:800});p.setDefaultTimeout(6000)
 const w='[data-inside=window]',vis=()=>p.locator(w).isVisible().catch(()=>false)
 const go=async()=>{if(!await vis()){await p.getByRole('button',{name:'Window',exact:true}).click();await p.waitForTimeout(700)}}
 await go();await p.getByPlaceholder('Town').last().click();await p.waitForTimeout(600);await p.screenshot({path:`j-escape-${t}-1.png`});await p.keyboard.press('Escape');await p.waitForTimeout(600);await p.screenshot({path:`j-escape-${t}-2.png`});console.log('window after Esc in combobox',await vis())
 await go();await p.locator(w).getByRole('button',{name:'tip'}).focus();await p.locator(w).getByRole('button',{name:'tip'}).hover();await p.waitForTimeout(900);await p.keyboard.press('Escape');await p.waitForTimeout(600);console.log('after Esc with tooltip',await vis())
 await go();await p.locator(w).getByRole('button',{name:'Say'}).focus();await p.keyboard.press('Escape');await p.waitForTimeout(600);console.log('Esc with nothing open: window stays?',await vis())
 await p.context().close()
 for(const [a,b] of [[844,390],[640,340],[390,844],[1000,800]]){const q=await open('glass-image-cropper-dialog',{theme:'dark',nogl:true,width:a,height:b});await q.getByRole('button',{name:'Crop'}).first().click();await q.waitForTimeout(1200);await q.screenshot({path:`j-cropper-${a}-${t}.png`});console.log(a,b,await q.evaluate(()=>{const e=document.querySelector('[role=dialog]');const s=[...e.querySelectorAll('button')].find(x=>x.textContent==='Save').getBoundingClientRect();return ['pane bottom',e.getBoundingClientRect().bottom,'Save',s.top,s.bottom].join(' ')}));await q.context().close()}
}
