const W=(p,t)=>p.waitForTimeout(t)
const pops=p=>p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].filter(e=>e.offsetWidth&&!/tooltip/.test(e.dataset.slot||'')).map(e=>e.dataset.slot).join(','))
const mid=async l=>{const b=await l.boundingBox();return[b.x+b.width/2,b.y+b.height/2]}
module.exports=async({open,ok})=>{for(const phone of [false,true]){const T=phone?' touch':'';const p=await open('my-form',{nogl:true,theme:'dark',phone});p.setDefaultTimeout(4000);const errs=[]
 const hit=(x,y)=>phone?p.touchscreen.tap(x,y):p.mouse.click(x,y)
 const trig=p.locator('[data-stage] [aria-haspopup]').first();let [tx,ty]=await mid(trig)
 await hit(tx,ty);await W(p,60);const [px,py]=await mid(p.locator('#plus'));console.log('trigger',tx,ty,'plus',px,py)
 await hit(px,py);await hit(px,py);await hit(px,py);await W(p,100);ok('plus x3 right after opening'+T,/plus 3/.test(await p.locator('#plus').innerText()),await p.locator('#plus').innerText())
 if(!phone){const b=await p.locator('#word').boundingBox();await p.mouse.dblclick(b.x+60,b.y+b.height/2);ok('dblclick word',(await p.evaluate(()=>getSelection().toString())).trim()!=='',await p.evaluate(()=>{const i=document.querySelector('#word');return i.value.slice(i.selectionStart,i.selectionEnd)}))}
 // number stepper
 const up=p.getByRole('button',{name:/increase|increment|plus|more/i}).last();if(await up.count()){const [x,y]=await mid(up);await hit(x,y);await hit(x,y);await W(p,200);console.log('stepper',await p.locator('input[aria-label=Guests]').inputValue().catch(()=>'?'))}
 // select in the popover, fast, twice
 for(const l of ['c','b']){const s=p.locator('[popover] [data-slot=select-trigger]').first();const[x,y]=await mid(s);await hit(x,y);await W(p,60);const o=p.locator('[role=option]',{hasText:'Letter '+l}).last();const[ox,oy]=await mid(o);await hit(ox,oy);await W(p,60);ok('select '+l+T,new RegExp('Letter '+l).test(await s.innerText()),(await s.innerText())+' dist '+Math.round(Math.hypot(ox-x,oy-y)));}
 await W(p,300);console.log('open after select',await pops(p))
 // date picker in the popover
 const d=p.locator('[popover] [data-slot=input-group-button], [popover] [data-slot=date-picker-trigger]').last();let[x,y]=await mid(p.locator('[popover] button[aria-haspopup=dialog]').first());await hit(x,y);await W(p,100);
 const nx=p.getByRole('button',{name:/^next$/i}).last();[x,y]=await mid(nx);await hit(x,y);await hit(x,y);await W(p,500);console.log('month',await p.evaluate(()=>[...document.querySelectorAll('[data-slot=calendar-heading],[aria-live]')].map(e=>e.textContent).join('|').slice(0,120)))
 const day=p.locator('[popover] :is(button,[role=gridcell])',{hasText:/^15$/}).last();await day.click();await W(p,500);console.log('after day',await pops(p),await p.evaluate(()=>[...document.querySelectorAll('[popover] [role=group] input:not([type=hidden])')].map(i=>i.value).join('/')))
 // popconfirm in the popover
 const r=p.getByRole('button',{name:'Remove'}).first();[x,y]=await mid(r);await hit(x,y);await W(p,60);const c=p.getByRole('button',{name:'Confirm'}).last();const[cx,cy]=await mid(c);await hit(cx,cy);await W(p,300);console.log('confirm at once (dist '+Math.round(Math.hypot(cx-x,cy-y))+'):',JSON.stringify(await p.locator('#log').innerText()),await pops(p));await W(p,300);if((await p.locator('#log').innerText())==='')await hit(cx,cy);await W(p,300);console.log('again',await p.locator('#log').innerText(),await pops(p))
 await p.keyboard.press('Escape');await W(p,400);console.log('esc',await pops(p));await hit(tx,ty);await W(p,500);console.log('open again',await pops(p));await p.screenshot({path:__dirname+`/form${T.trim()}.png`});await p.context().close()}}
