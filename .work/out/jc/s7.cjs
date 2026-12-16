module.exports=async({open})=>{ 
 const p=await open('glass-message-basic',{phone:true}); await p.locator('[data-glass-message-bubble]').nth(0).tap(); await p.waitForTimeout(1200)
 const clip={x:30,y:20,width:260,height:70},s=n=>p.screenshot({path:__dirname+'/k-'+n+'.png',clip})
 await s('0'); const set=f=>p.evaluate(f)
 await set(()=>{const e=document.querySelector('[data-glass-message] .bottom-full');e.style.transition='none'}); await p.waitForTimeout(300); await s('1-notransition')
 await set(()=>{const e=document.querySelector('[data-glass-message] .bottom-full');e.style.backdropFilter='blur(12px)'}); await p.waitForTimeout(300); await s('2-nosaturate')
 await set(()=>{const e=document.querySelector('[data-glass-message] .bottom-full');e.style.backdropFilter='blur(24px)'}); await p.waitForTimeout(300); await s('3-blur24')
 await set(()=>{const d=document.createElement('div');d.className='bottom-x';d.style.cssText='position:fixed;left:72px;top:36px;width:140px;height:38px;border-radius:99px;background:rgb(255 255 255/.75);backdrop-filter:blur(12px)';document.querySelector('[data-glass-message] .bottom-full').style.display='none';document.body.append(d)}); await p.waitForTimeout(300); await s('4-plain')
 await p.context().close()
 const q=await open('glass-marker-sticky',{phone:true}); await q.evaluate(()=>{const v=[...document.querySelectorAll('main *')].find(e=>e.scrollHeight>e.clientHeight+50&&/auto|scroll/.test(getComputedStyle(e).overflowY));v.scrollTop=60;document.querySelectorAll('li').forEach(l=>l.style.justifyContent='center')}); await q.waitForTimeout(500); await q.screenshot({path:__dirname+'/k-5-marker.png',clip:{x:60,y:70,width:260,height:70}})
}
