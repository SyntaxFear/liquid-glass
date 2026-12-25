module.exports=async({open,ok})=>{
 const rec=(p,sel,props,ms)=>p.evaluate(([sel,props,ms])=>new Promise(r=>{const out=[],t0=performance.now();const f=()=>{const t=Math.round(performance.now()-t0);const e=[...document.querySelectorAll(sel)].at(-1);if(e){const s=getComputedStyle(e),b=e.getBoundingClientRect();out.push([t,...props.map(q=>q==='h'?+b.height.toFixed(1):q==='x'?+b.x.toFixed(1):q==='y'?+b.y.toFixed(1):s[q])].join(' '))}else out.push(t+' -');if(t<ms)requestAnimationFrame(f);else{const n=Math.ceil(out.length/14);r(out.filter((_,i)=>i%n===0||i===out.length-1).join(' | '))}};f()}),[sel,props,ms])
 const anims=(p,sel)=>p.evaluate((sel)=>[...new Set([...document.querySelectorAll(sel)].flatMap(e=>e.getAnimations({subtree:true}).map(a=>`${a.transitionProperty||a.animationName||'waapi'} ${a.effect.getTiming().duration}+${a.effect.getTiming().delay} ${String(a.effect.getTiming().easing).slice(0,40)}`)))].join(' ; ').slice(0,900),sel)
 for(const reduced of [false,true]){
 const T=async(n,f)=>{try{const p=await open(n.split('#')[0],{reduced,width:640});console.log((reduced?'REDUCED ':'')+n,await f(p));await p.context().close()}catch(e){ok(n,false,e.message.slice(0,200))}}
 await Promise.all([
 T('glass-field-basic',async p=>{const r=rec(p,'[data-slot=field-error]',['opacity','translate','scale','y'],900);await p.locator('button[type=submit]').click();const a=await anims(p,'form');return await r+'\n   '+a}),
 T('glass-textarea-basic',async p=>{const r=rec(p,'[data-glass-host]:has(textarea)',['h'],900);await p.locator('textarea').fill('1\n2\n3\n4\n5');return await r})])
 await Promise.all([
 T('glass-otp-input-basic',async p=>{await p.locator('input').focus();await p.keyboard.type('4');await p.waitForTimeout(1000);const r=rec(p,'[data-glass-skip].absolute.top-0',['translate','opacity'],900);await p.keyboard.type('8');const a=await anims(p,'section');return await r+'\n   '+a}),
 T('glass-number-input-basic',async p=>{const r=rec(p,'.t-reel, [class*=reel]',['transform','translate'],900);await p.locator('button[aria-label="One guest more"]').click();const a=await anims(p,'section');return await r+'\n   '+a})])
 await Promise.all([
 T('glass-tags-input-basic',async p=>{const i=p.locator('input[placeholder], input:not([type=hidden])').last();await i.click();const r=rec(p,'[data-glass-host]',['h'],1400);await p.keyboard.type('lighthouse,');const a=await anims(p,'section');return await r+'\n   '+a}),
 T('glass-combobox-basic',async p=>{const r=rec(p,'[data-glass-popup]',['h','opacity','visibility'],1300);const r2=rec(p,'[role=option]:nth-child(4)',['opacity','translate','transform'],1300);await p.locator('input[role=combobox]').click();const o=await r+'\n   row '+await r2;const c=rec(p,'[data-glass-popup]',['h','opacity','visibility'],900);await p.keyboard.press('Escape');return o+'\n   close '+await c})])
 await Promise.all([
 T('glass-password-input-basic',async p=>{await p.locator('button[aria-label="Show password"]').click();const a=await anims(p,'section');await p.locator('input').fill('hi');return a+'\n   '+await anims(p,'section')}),
 T('glass-form-summary',async p=>{const r=rec(p,'form > [data-slot=alert], form [role=group]',['h','opacity'],900);await p.locator('button[type=submit]').click();const a=await anims(p,'form');return await r+'\n   '+a})])
 }
}
