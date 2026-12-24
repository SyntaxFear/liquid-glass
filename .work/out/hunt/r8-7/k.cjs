// helper: a session of keys with a transcript. s.key(k, ms), s.tree(), s.note()
const H=require('./h.cjs')
exports.session=async(p)=>{const c=await p.context().newCDPSession(p);let before=await H.tree(p,c);const s={c,p}
s.log=async()=>{for(const e of await p.evaluate(()=>__take()))console.log(`        ${e.join(' | ')}`)}
s.at=()=>H.focusAx(c)
s.ring=()=>p.evaluate(()=>document.activeElement===document.body?'BODY':__ring(document.activeElement).slice(0,2).join(',')||'NO-RING')
s.key=async(k,ms=450)=>{for(const one of k.split(' ')){await p.keyboard.press(one);await p.waitForTimeout(ms);console.log(`  ${one} -> ${await s.at()}  <${await s.ring()}>`);await s.log()}}
s.type=async(t,ms=400)=>{await p.keyboard.type(t,{delay:25});await p.waitForTimeout(ms);console.log(`  "${t}" -> ${await s.at()}`);await s.log()}
s.wait=async(ms)=>{await p.waitForTimeout(ms);console.log(`  …${ms} -> ${await s.at()}`);await s.log()}
s.diff=async()=>{const now=await H.tree(p,c),b=new Map();for(const x of before)b.set(x.trim(),(b.get(x.trim())||0)+1);for(const x of now){const n=b.get(x.trim())||0;if(n)b.set(x.trim(),n-1);else console.log('     + '+x)}before=now}
s.say=(t)=>console.log('# '+t)
await p.evaluate(()=>__take());return s}
