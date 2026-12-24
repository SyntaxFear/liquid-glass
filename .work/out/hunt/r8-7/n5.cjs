const {session}=require('./k.cjs')
module.exports=async({open})=>{for(const [n,o] of [['glass-action-bar-basic',{nogl:true}],['TableBar',{nogl:true}],['App',{nogl:true}],['glass-alert-basic',{nogl:true}],['glass-banner-basic',{nogl:true}]]){const p=await open(n,{bare:true,...o});await p.waitForTimeout(700);const s=await session(p);console.log('\n## '+n)
const to=async(re,k='Tab')=>{for(let i=0;i<30&&!re.test(await s.at());i++){await p.keyboard.press(k);await p.waitForTimeout(80)}await p.evaluate(()=>__take());console.log('  to '+await s.at())}
if(/action/.test(n)){await to(/"Archive"/);await s.key('ArrowRight Enter Enter',900);await s.key('Tab',200)}
if(n==='TableBar'){await to(/"Select Mateo/);await s.key('Space',900);await to(/"Archive"/);await s.key('ArrowRight Enter Enter',900);await s.key('Tab',200)}
if(n==='App'){await to(/"Porto"/);await s.key('Control+B',900);await s.key('Tab',200);await to(/"Office"/,'Shift+Tab');await s.key('Enter',700);await s.key('Tab',200);await s.key('Control+B',900)}
if(/alert/.test(n)){await to(/Close/);await s.key('Enter',900);await s.key('Tab',200)}
if(/banner/.test(n)){await to(/Close/);await s.key('Enter',900);await s.key('Tab',200)}
await p.context().close()}}
