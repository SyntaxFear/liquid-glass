const D=__dirname+'/'
module.exports = async ({ open }) => { let p
 const shot=(k)=>p.screenshot({path:D+`h-${k}.png`})
 const live=()=>p.evaluate(()=>[...document.querySelectorAll('[aria-live],[role=status]')].map(x=>x.textContent).filter(Boolean).join(' / '))
 const touch=async(sel,i,dx,dy,name,hold=600)=>{const c=await p.context().newCDPSession(p);const b=await p.locator(sel).nth(i).boundingBox();const x=b.x+Math.min(b.width/2,60),y=b.y+Math.min(b.height/2,20);const t=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});await t('touchStart',x,y);await p.waitForTimeout(hold);for(let i=1;i<=10;i++){await t('touchMove',x+dx*i/10,y+dy*i/10);await p.waitForTimeout(25)}await p.waitForTimeout(500);if(name)await shot(name);await t('touchEnd');await p.waitForTimeout(800);console.log(sel,await live())}
 const O={theme:'dark',nogl:true,phone:true}
 p=await open('glass-kanban-basic',O); await touch('[data-sortable-row] [data-sortable-row]',0,250,20,'k'); await shot('k2'); await p.context().close()
 p=await open('glass-sortable-list-group',O); await touch('[data-sortable-handle]',0,0,230,'s',100); await shot('s2'); await p.context().close()
 p=await open('glass-event-calendar-basic',O); await touch('[data-event-value="review"]',0,0,110,'e'); await p.locator('[data-event-value="printer"]').tap(); await p.waitForTimeout(600); await shot('e2'); await p.context().close()
 p=await open('glass-tree-view-move',O); await touch('[data-value="storm"]',0,0,-90,'t'); await shot('t2'); await p.context().close()
 p=await open('glass-item-basic',O); await touch('[data-slot=item],li',1,-150,0,'i',0); await shot('i2'); await p.context().close()
 p=await open('glass-table-columns',O); await shot('tc'); await p.context().close()
 p=await open('glass-date-reel-basic',O); await touch('[role=spinbutton],input',1,0,-120,'r',0); await p.waitForTimeout(900); await shot('r2'); await p.context().close()
 p=await open('glass-chart-basic',O); await touch('svg',0,120,0,'c',100); await p.context().close()
 p=await open('glass-timeline-row',O); await shot('tr'); await p.context().close()
}
