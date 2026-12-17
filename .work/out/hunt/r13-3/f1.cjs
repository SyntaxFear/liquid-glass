module.exports=async({open})=>{
 const p=await open('App',{nogl:true,theme:'dark',width:1280,height:1000});p.setDefaultTimeout(5000);const w=(n)=>p.waitForTimeout(n);const k=p.keyboard
 await p.evaluate(()=>{window.lg=[];document.addEventListener('focusin',e=>lg.push(Math.round(performance.now()-t0)+':'+e.target.tagName+':'+(e.target.ariaLabel??e.target.textContent).slice(0,12)),true);window.t0=performance.now()
  const f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(o){lg.push(Math.round(performance.now()-t0)+' focus('+(this.ariaLabel??this.textContent).slice(0,12)+') by '+new Error().stack.split('\n').slice(2,6).map(s=>s.trim().split(' ')[1]).join('<'));return f.call(this,o)}})
 const say=async(n)=>{const a=()=>p.evaluate(()=>{const a=document.activeElement;return a.tagName+':'+(a.ariaLabel??a.textContent).slice(0,14)+(a.closest('[inert]')?' (inert)':'')+' in '+(a.closest('[role=dialog]')?.dataset.slot??'none')});const one=await a();const lg=await p.evaluate(()=>{const l=window.lg;window.lg=[];return l});await k.press('Tab');const two=await a();await k.press('Tab');console.log(n,one,'| Tab',two,'| Tab',await a());console.log('   ',lg.join(' ; ').slice(0,900));await p.evaluate(()=>{lg=[];t0=performance.now()})}
 await p.evaluate(()=>go('/list'));await w(1400);
 for(let i=0;i<2;i++){
 await p.evaluate(()=>{lg=[];t0=performance.now()});await p.locator('main li a').nth(1).click();await w(1500);await say('row')
 await p.getByRole('link',{name:'Edit it'}).click();await w(1500);await say('edit by a press');await k.press('Escape');await w(1200);await say('esc')
 await p.goForward();await w(2500);await say('forward');await k.press('Escape');await w(1200);await say('esc');await k.press('Escape');await w(1200)
 await p.evaluate(()=>{lg=[];t0=performance.now();location.hash='#/list/x/edit'});await w(3000);await say('straight');await k.press('Escape');await w(1200);await p.evaluate(()=>go('/list'));await w(1400)}
 await p.context().close()
}
