const W=(p,t)=>p.waitForTimeout(t)
module.exports=async({open,ok})=>{
 // popconfirm
 for(const id of ['glass-popconfirm-rows','glass-popconfirm-basic']){let p=await open(id,{nogl:true,theme:'dark'});let t=p.locator('[data-stage] [aria-haspopup]').first();await t.dblclick();await W(p,600);ok(id+' double click stays open, answers nothing',await p.locator('[role=dialog]:visible').count()===1&&await p.locator('[aria-busy=true]').count()===0);await p.context().close()
  p=await open(id,{nogl:true,theme:'dark'});t=p.locator('[data-stage] [aria-haspopup]').first();const b=await t.boundingBox();await p.mouse.click(b.x+b.width/2,b.y+b.height/2);await W(p,130);const c=p.locator('[role=dialog] button').first();const r=await c.boundingBox();const far=Math.hypot(r.x+r.width/2-b.x-b.width/2,r.y+r.height/2-b.y-b.height/2);await p.mouse.click(r.x+r.width/2,r.y+r.height/2);await W(p,600);ok(id+' Cancel 130 ms later',await p.locator('[role=dialog]:visible').count()===(far<10?1:0),'way '+Math.round(far));await p.context().close()}
 // typing
 const p=await open('x4-type',{nogl:true,reduced:true});
 for(const [k,s,want] of [['secs','2130','21:30|sec'],['secs','213015','21:30:15'],['secs','143015','14:30:15'],['secs','021305p','14:13:05'],['secs','21:30:15','21:30:15'],['secs','003015','00:30:15'],['secsko','213015','21:30:15'],['time','2130','21:30'],['time','1430','14:30'],['kept','213015','21:30:15'],['date','122420262130','2026-12-24T21:30']]){
  await p.evaluate(()=>document.querySelector('form').reset());await W(p,40);await p.locator(`[data-h=${k}] input[data-type]:not([data-type=dayPeriod])`).first().focus();await p.keyboard.type(s,{delay:8});await W(p,30)
  const got=await p.evaluate(k=>[document.querySelector(`[data-h=${k}] input[type=hidden]`)?.value,[...document.querySelectorAll(`[data-h=${k}] input[data-type]`)].map(i=>i.value||'_').join(' '),document.activeElement.dataset.type].join('|'),k)
  ok(`${k} ${s}`,want.includes('sec')?/09 30 _ PM\|second/.test(got):got.startsWith(want+'|'),got)}
 // wrapped fields: a press on each line, the height of the glass, typing across, resizing
 const q=await open('x4-dates&w=200',{nogl:true,width:700,height:900});const f=q.locator('[data-date-field]')
 for(const [i,sel,name] of [[1,'input[data-type=hour]','hour'],[1,'input[data-type=day]','day'],[4,'[data-date-end="1"] input[data-type=year]','year'],[4,'[data-date-end="0"] input[data-type=year]','year']]){const e=f.nth(i).locator(sel),b=await e.boundingBox();await q.mouse.click(b.x+b.width/2,b.y+b.height-2);const at=await e.evaluate(e=>document.activeElement===e);ok('press on '+sel,at);await q.mouse.click(b.x+b.width/2,b.y+2);ok('and at its top',await e.evaluate(e=>document.activeElement===e))}
 const g=f.nth(3);await g.locator('input[data-type=month]').focus();await q.keyboard.type('122420260930p');ok('typed over two lines',await g.locator('input[type=hidden]').first().inputValue()==='2026-12-24T21:30',await g.locator('input[type=hidden]').first().inputValue())
 const h=()=>f.nth(4).evaluate(e=>[e.offsetHeight,e.scrollWidth-e.clientWidth]);console.log('narrow',await h());await q.evaluate(()=>document.querySelector('[data-w]').style.width='330px');await W(q,300);console.log('wide',await h());await q.evaluate(()=>document.querySelector('[data-w]').style.width='200px');await W(q,300);console.log('narrow',await h())
 await f.nth(4).locator('button').click();await W(q,900);await q.screenshot({path:__dirname+'/open.png'})
}
