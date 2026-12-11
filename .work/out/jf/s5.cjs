const path=require('path')
module.exports=async({open})=>{
 const p=await open('glass-input-group-basic',{width:640})
 const w=p.evaluate(()=>new Promise(r=>{const o=[],t0=performance.now();const f=()=>{const t=Math.round(performance.now()-t0),b=document.querySelector('[data-slot=input-group-button]');o.push(`${t}:${b.offsetWidth} ${b.innerText.replace(/\s+/g,'')}`);t<3200?setTimeout(f,120):r(o.join(' | '))};f()}))
 await p.locator('section button').click();await p.waitForTimeout(250);await p.screenshot({path:path.join(__dirname,'copied.png')});console.log('copy',await w);await p.context().close()
 for(const [t,d,sel] of [['combo','glass-combobox-basic','input[role=combobox]'],['phone','glass-phone-input-basic','button[aria-label^=Country]']]){
 const q=await open(d,{width:640});await q.locator(sel).click();await q.waitForTimeout(2500)
 const c=q.evaluate(()=>new Promise(r=>{const o=[],t0=performance.now();const f=()=>{const t=Math.round(performance.now()-t0),e=document.querySelector('[data-glass-popup]'),l=e?.querySelector('[data-glass-list]'),i=[...(l?.querySelectorAll('[role=option]')??[])].at(-1);o.push(`${t}:${l?getComputedStyle(l).opacity+'/'+getComputedStyle(l).transform.slice(0,40)+' row '+(i&&getComputedStyle(i).opacity):'gone'}`);t<1500?setTimeout(f,60):r(o.join(' | '))};f()}))
 await q.mouse.click(5,5);console.log(t,'close',await c);await q.context().close()}
 const n=await open('glass-number-input-basic',{width:640});const b=n.locator('button[aria-label="One guest more"]');const s=n.evaluate(()=>new Promise(r=>{const o=[],t0=performance.now();const e=document.querySelector('[data-glass-host]');const f=()=>{const t=Math.round(performance.now()-t0),m=getComputedStyle(e).transform;if(m!=='none')o.push(t+':'+m.split(',')[4]);t<4000?requestAnimationFrame(f):r(o.join(' '))};f()}))
 for(let i=0;i<5;i++)await b.click({force:true});console.log('nudge',await s);await n.context().close()
}
