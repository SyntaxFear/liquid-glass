const {}= {}
const sane=()=>{const o=[];for(const c of document.querySelectorAll('[data-case]')){const n=c.dataset.case;const an=c.getAnimations({subtree:true}).filter(a=>a.playState==='running'&&a.effect.getComputedTiming().iterations!==Infinity);if(an.length)o.push(n+' still running '+an.length);const u=c.querySelector('[data-under]').getBoundingClientRect(),b=c.firstElementChild.getBoundingClientRect();o.push(`${n} h${Math.round(b.height)} gap${Math.round(u.top-b.bottom)}`);const st=[...c.querySelectorAll('[style]')].filter(e=>e.tagName!=='CANVAS'&&/(^|;)\s*(height|overflow-y|min-width|translate|order|transition|flex|max-width|margin):/.test(e.getAttribute('style')));if(st.length)o.push(n+' style '+st[0].tagName+(st[0].className+'').slice(0,40)+' '+st[0].getAttribute('style').slice(0,90))}return o.join(' | ')}
module.exports=async({open,ok})=>{const O={nogl:true,theme:'dark',width:1000,height:900};let p
 const S=async(l)=>console.log(l,'=>',await p.evaluate(sane))
 const track=(fn,ms=700)=>p.evaluate(([f,ms])=>new Promise(r=>{const o=[],t=performance.now();const g=()=>{const out=[...document.querySelectorAll('[data-case]')].map(c=>{const box=c.firstElementChild.getBoundingClientRect();const rows=[...c.querySelectorAll('[data-sortable-row],tbody tr,[role=treeitem]')].filter(e=>getComputedStyle(e).opacity!=='0');const over=Math.max(0,...rows.map(e=>e.getBoundingClientRect().bottom-box.bottom));return Math.round(box.height)+(over>1?'!'+Math.round(over):'')}).join('/');o.push(out);performance.now()-t<ms?requestAnimationFrame(g):r(o.filter((_,i)=>i%3==0).join(' '))};eval(f);g()}),[fn,ms])
 const drag=async(from,to,o={})=>{const a=await from.boundingBox(),b=await to.boundingBox();await p.mouse.move(a.x+(o.x??30),a.y+a.height/2);await p.mouse.down();await p.mouse.move(a.x+36,a.y+a.height/2+6);await p.mouse.move(b.x+36,b.y+b.height/2+(o.dy??0),{steps:8});await p.waitForTimeout(o.hold??200);if(!o.keep)await p.mouse.up()}
 // sortable
 p=await open('sort',O);await S('sort')
 console.log('del',await track("so.del('r1')"));await S('');console.log('restore',await track("so.add(1,{value:'r1',label:'Row number 1'})"));await S('')
 console.log('quick',await track("so.del('r1');setTimeout(()=>so.del('r2'),80);setTimeout(()=>so.add(1,{value:'r1',label:'Row number 1'}),160)",900));await S('')
 const row=(c,i)=>p.locator(`[data-case=${c}] [data-sortable-row]`).nth(i), h=(c,i)=>row(c,i).locator('[data-sortable-handle]')
 const g=await row('sr',0).locator('[data-sortable-handle]').count();console.log('handles',g)
 const from=(c,i)=>g?h(c,i):row(c,i)
 await drag(from('sr',0),row('sr',3),{x:g?8:30});await p.waitForTimeout(900);console.log('refused',await p.evaluate(()=>[...document.querySelectorAll('[data-case=sr] [data-sortable-row]')].map(r=>r.dataset.sortableRow).join()));await S('')
 await drag(from('so',0),row('so',2),{x:g?8:30,keep:true});console.log('row deleted while another is held',await track("so.del('r4')"));await p.mouse.up();await p.waitForTimeout(700);await S('')
 console.log('to none',await track('so.set([])'));await S('');console.log('from none',await track('so.many(3)'));await S('');await p.context().close()
 // table
 p=await open('data',O);await S('data');console.log('del',await track("dt.del('r1')"));console.log('add',await track("dt.add(1,{value:'r1',id:'r1',name:'Name 1',n:3})"));console.log('quick',await track("dt.del('r1');setTimeout(()=>dt.del('r2'),80);setTimeout(()=>dt.add(1,{value:'r1',id:'r1',name:'Name 1',n:3}),160)",900));await S('')
 console.log('none',await track('dt.set([])'));await S('');console.log('from none',await track('dt.many(3)'));await S('');await p.context().close()
 for(const s of ['data2000','data2000s','sort2000']){const n=s[0]=='d'?'dt':'so';let t=Date.now();p=await open(s,{...O});console.log(s,'open',Date.now()-t);t=Date.now();console.log(' del',(await track(n+".del('r1')",500)).slice(0,90),Date.now()-t);console.log(' none',(await track(n+".set([])",500)).slice(0,60),' back',(await track(n+".many(2000)",500)).slice(0,60),Date.now()-t);await S('');await p.context().close()}
 // tree
 p=await open('tree',O);const ti=(c,t)=>p.locator(`[data-case=${c}] [role=treeitem]`).filter({hasText:t}).last();await S('tree')
 for(const c of ['tr','tf']){await drag(ti(c,'Leaf C'),ti(c,'Folder B'),{hold:120});console.log(c,await track('1',600));await S(c+' into shut folder');console.log(await p.evaluate(c=>[...document.querySelectorAll(`[data-case=${c}] [role=treeitem]`)].map(x=>x.dataset.value).join(),c))}
 console.log('back',await track('tr.set(tr.T0())'));await S('');await p.screenshot({path:__dirname+'/tree.png'});await p.context().close()
}
