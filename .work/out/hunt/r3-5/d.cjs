const D=__dirname+'/'
module.exports = async ({ open }) => { let p; let n=0
 const shot=(k)=>p.screenshot({path:D+`d-${k}.png`})
 const box=(s,i=0)=>p.locator(s).nth(i).boundingBox()
 const live=()=>p.evaluate(()=>[...document.querySelectorAll('[aria-live],[role=status]')].map(x=>x.textContent).filter(Boolean).join(' / '))
 const drag=async(b,dx,dy,mid)=>{const x=b.x+Math.min(b.width/2,60),y=b.y+Math.min(b.height/2,20);await p.mouse.move(x,y);await p.mouse.down();for(let i=1;i<=12;i++){await p.mouse.move(x+dx*i/12,y+dy*i/12);await p.waitForTimeout(20)}await p.waitForTimeout(400);if(mid)await shot(mid);await p.mouse.up();await p.waitForTimeout(700)}
 const act=()=>p.evaluate(()=>{const a=document.activeElement;return a.tagName+' '+(a.getAttribute('aria-label')||a.innerText||'').replace(/\s+/g,' ').slice(0,60)})
 // event calendar
 p=await open('glass-event-calendar-basic',{theme:'dark',nogl:true,width:900,height:900})
 const evs=()=>p.evaluate(()=>[...document.querySelectorAll('[data-event-value]')].map(e=>e.getAttribute('data-event-value').slice(0,8)+':'+e.innerText.replace(/\s+/g,' ')).join(', '))
 console.log(await evs()); await drag(await box('[data-event-value="kickoff"]'),103,55,'ev1'); console.log('dragged', await act(), '|', await live()); await shot('ev2')
 await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); console.log('lifted', await live()); await p.keyboard.press('Space'); await p.waitForTimeout(600); console.log('put', await act(), '|', await live())
 await p.mouse.click((await box('[data-event-value="budget"]')).x+20,(await box('[data-event-value="budget"]')).y+15); await p.waitForTimeout(600); await shot('ev3'); console.log('details',await act()); await p.keyboard.press('Escape'); await p.waitForTimeout(400); console.log('esc',await act())
 { const b=await box('[data-event-value="budget"]'); await p.mouse.move(b.x+30,b.y+b.height-3); await p.mouse.down(); for(let i=1;i<=10;i++){await p.mouse.move(b.x+30,b.y+b.height-3+i*6);await p.waitForTimeout(20)} await shot('ev4'); await p.mouse.up(); await p.waitForTimeout(600); console.log('stretched',await live(), await act()) }
 { const b=await box('[data-event-value="market"]'); await p.mouse.move(b.x+20,b.y+20); await p.mouse.down(); await p.mouse.move(b.x-100,b.y+100,{steps:8}); await p.keyboard.press('Escape'); await p.waitForTimeout(500); await p.mouse.up(); await p.waitForTimeout(400); console.log('esc mid', await live(), await act()) }
 { const b=await box('[data-event-value="dentist"]'); await p.mouse.move(b.x+30,b.y+230); await p.mouse.down(); await p.mouse.move(b.x+30,b.y+290,{steps:8}); await p.mouse.up(); await p.waitForTimeout(700); await shot('ev5'); console.log('drawn', await act(), await live()) }
 for (const v of ['Month','Agenda','Day','Week']) { await p.getByRole('radio',{name:v}).or(p.getByRole('tab',{name:v})).or(p.getByRole('button',{name:v,exact:true})).first().click(); await p.waitForTimeout(700); await shot('ev-'+v) }
 await p.context().close()
 // kanban
 p=await open('glass-kanban-basic',{theme:'dark',nogl:true,width:900,height:700}); const kan=()=>p.evaluate(()=>[...document.querySelectorAll('[data-sortable-list]')].map(l=>l.innerText.replace(/\s+/g,' ').slice(0,120)).join(' || '))
 await drag(await box('[data-sortable-row] [data-sortable-row]',0),330,60,'k1'); await shot('k2'); console.log('kanban',await kan(),'|',await live(),'|',await act()); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500); await shot('k3'); console.log(await live()); await p.keyboard.press('Escape'); await p.waitForTimeout(500); console.log(await live(),await act()); await p.context().close()
}
