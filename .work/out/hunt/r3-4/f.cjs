const o=__dirname+'/'
module.exports=async({open,ok})=>{
 const p=await open('app',{theme:'dark',width:1100,height:760})
 await p.evaluate(()=>{window.n=0;for(const k of ['drawArrays','drawElements']){const f=WebGL2RenderingContext.prototype[k];WebGL2RenderingContext.prototype[k]=function(...a){n++;return f.apply(this,a)}}})
 await p.waitForTimeout(3000)
 const idle=async n=>{const a=await p.evaluate(()=>window.n);await p.waitForTimeout(2000);console.log(n,'draws in 2 s at rest',await p.evaluate(()=>window.n)-a)}
 const tones=async n=>console.log(n,await p.evaluate(()=>{const m={};document.querySelectorAll('[data-glass-tone]').forEach(e=>{const k=e.dataset.glassTone;(m[k]??=[]).push((e.dataset.slot||e.tagName)+':'+(e.getAttribute('aria-label')||e.textContent).slice(0,12))});return JSON.stringify(m)}))
 await idle('start');await tones('dark')
 await p.click('text="View"');await p.waitForTimeout(2500)
 await p.evaluate(()=>document.documentElement.dataset.theme='light');await p.waitForTimeout(3500);await tones('light');await p.screenshot({path:o+'th-light-open.png'})
 await p.keyboard.press('Escape');await p.waitForTimeout(2000);await p.screenshot({path:o+'th-light.png'});await idle('light')
 await p.click('button[aria-label*="idebar"]');await p.waitForTimeout(2500);await p.screenshot({path:o+'th-fold.png'})
 await p.evaluate(()=>document.documentElement.dataset.theme='dark');await p.waitForTimeout(3000);await tones('dark again');await p.screenshot({path:o+'th-dark.png'});await idle('end')
}
