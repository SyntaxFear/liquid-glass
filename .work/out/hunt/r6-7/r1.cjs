const {page}=require('./h.cjs')
module.exports=async(k)=>{
 const S='[data-glass-item-row],#after'
 for(const reduced of [false,true]){console.log('==== ITEM',reduced?'reduced':'normal');const p=await page(k,'z-item',{reduced})
  const pick=async(i,name)=>{await p.press(p.locator('[data-glass-item-more]').nth(i));await p.tick(700);const m=p.getByRole('menuitem',{name}).first();const[a,b]=await p.at(m);await p.mouse.move(a,b);await p.tick(50);await p.watch(S,'yho');await p.mouse.down();await p.tick(33);await p.mouse.up()}
  await pick(1,'Archive');await p.tick(700);await p.got('archive b');
  await pick(1,'Archive');await p.tick(100);await p.evaluate(()=>rows(all));await p.tick(600);await p.got('archive, undone 100 ms later',{log:false})
  await pick(1,'Server');await p.tick(1500);await p.got('server 600',{log:false})
  await p.evaluate(()=>rows(all));await p.tick(100)
  await pick(1,'Fails');await p.tick(1200);await p.got('fails',{log:false})
  await pick(5,'Delete');await p.tick(700);await p.got('delete last',{log:false})
  await p.context().close()}
}
