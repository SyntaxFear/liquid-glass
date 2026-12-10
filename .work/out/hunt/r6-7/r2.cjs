const {page}=require('./h.cjs')
module.exports=async(k)=>{
 for(const reduced of [false,true]){console.log('==== CHIPS',reduced?'reduced':'normal');const p=await page(k,'z-chips',{reduced})
  const S='[data-k^=c],[data-k^=v],[data-k^=p],[data-k^=a]'
  await p.watch(S,'xyo');await p.evaluate(()=>names(w=>w.filter(x=>x!=='Kofi')));await p.tick(500);await p.got('Kofi goes',{log:false,max:12})
  await p.watch(S,'xyo');await p.evaluate(()=>names(w=>w.filter(x=>x!=='Mateo')));await p.tick(100);await p.evaluate(()=>names(all));await p.tick(500);await p.got('Mateo goes, all back at 100',{log:false,max:40})
  await p.evaluate(()=>hid(true));await p.tick(100);await p.evaluate(()=>names(w=>w.slice(0,3)));await p.tick(300);await p.watch('[data-k^=h],[data-k=p4]','xyo');await p.evaluate(()=>{hid(false)});await p.tick(400);await p.got('shown again',{max:12})
  await p.context().close()
  const f=await page(k,'glass-filters-basic',{reduced});console.log(await f.evaluate(()=>[...document.querySelectorAll('[data-glass-chip]')].map(e=>e.textContent).join('/')))
  const F='[data-stage] [data-glass-chip],[data-glass-filter],[data-stage] table';await f.watch(F,'xo');const x=f.locator('[data-stage] button[aria-label^="Remove"]').first();console.log('n',await x.count());await f.press(x);await f.tick(600);await f.got('first condition goes',{log:false,max:30});await f.context().close()}
}
