const {session}=require('./k.cjs')
module.exports=async({open})=>{for(const [n,o] of [['Letters',{}],['Letters',{nogl:true,strict:true}],['OwnBar',{nogl:true}],['OwnBar',{}]]){const p=await open(n,{bare:true,...o});await p.waitForTimeout(o.nogl?600:3000);const s=await session(p);console.log('\n## '+n+JSON.stringify(o))
await p.evaluate(()=>{const f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(...a){f.apply(this,a);__log.push([Math.round(performance.now()-__t0),'focus()',__name(this),document.activeElement===this?'got it':'REFUSED now '+__name(document.activeElement),this.closest('[inert]')?'inert':''])}})
const to=async(re,k='Tab')=>{for(let i=0;i<30&&!re.test(await s.at());i++){await p.keyboard.press(k);await p.waitForTimeout(80)}await p.evaluate(()=>__take());console.log('  to '+await s.at())}
await to(n==='Letters'?/"Mateo"/:/"Select Mateo/);await s.key('Space',900);await to(/"Delete"/);await s.key('Enter',900);await s.key('Tab',200);await s.key('Enter',1200);await s.key('Tab',200)
await p.context().close()}}
