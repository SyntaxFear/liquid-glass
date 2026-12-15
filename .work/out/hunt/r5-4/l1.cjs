const sane=()=>{const o=[];const v=(e)=>e.checkVisibility();for(const c of document.querySelectorAll('[data-case]')){const n=c.dataset.case;const an=c.getAnimations({subtree:true}).filter(a=>a.playState==='running'&&!(a.effect.getComputedTiming().iterations===Infinity));if(an.length)o.push(n+' still running '+an.length);const u=c.querySelector('[data-under]').getBoundingClientRect(),b=c.firstElementChild.getBoundingClientRect();o.push(`${n} h${Math.round(b.height)} gap${Math.round(u.top-b.bottom)}`);if(c.querySelector('[data-folded]'))o.push(n+' FOLDED');const st=[...c.querySelectorAll('[style]')].filter(e=>/(^|;)\s*(height|overflow-y|min-width|translate|order|transition|flex|max-width):/.test(e.getAttribute('style')));if(st.length)o.push(n+' style '+st[0].tagName+(st[0].className+'').slice(0,40)+' '+st[0].getAttribute('style').slice(0,90))
 const inert=[...c.querySelectorAll('[inert]')].filter(v).length;if(inert)o.push(n+' inert '+inert)}return o.join(' | ')}
const track=(sel,ms)=>new Promise(r=>{const o=[],t=performance.now();const f=()=>{const e=document.querySelector(sel);const now=performance.now()-t;o.push([Math.round(now),Math.round(e.getBoundingClientRect().top)]);now<ms?requestAnimationFrame(f):r(o)};f()})
module.exports=async({open,ok})=>{const O={nogl:true,theme:'dark',width:1000,height:900};let p
 const more=async(c,i)=>{await p.locator(`[data-case=${c}] [data-glass-item-more]`).nth(i).click();await p.waitForTimeout(500)}
 const S=async(l)=>console.log(l,'=>',await p.evaluate(sane)), rows=(c)=>p.evaluate(c=>[...document.querySelectorAll(`[data-case=${c}] [data-glass-item-row]`)].map(r=>r.textContent.match(/Row number (\d+)/)?.[1]).join(),c)
 p=await open('items',O);await S('items 0')
 await more('it',1);const tr=p.evaluate(`(${track})('[data-under=it]',900)`);await p.getByRole('menuitem',{name:'Archive'}).click();const t=await tr;console.log(t.filter((_,i)=>i%4==0).map(x=>x[1]).join(' '));await p.waitForTimeout(800);await S('archived r1');console.log(await rows('it'),'focus',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,130)))
 // quick undo: added again while folding
 await more('it',0);await p.getByRole('menuitem',{name:'Delete'}).click();await p.waitForTimeout(330);await p.evaluate(()=>it.add(0,{value:'r0',label:'Row number 0'}));await p.waitForTimeout(900);await S('undo quick');console.log(await rows('it'))
 // deleted then restored after removal at once
 await more('ref',1);await p.getByRole('menuitem',{name:'Delete'}).click();await p.waitForTimeout(1500);await S('refused');console.log(await rows('ref'),await p.locator('[data-case=ref] output').textContent(),'focus',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,100)))
 // keyboard delete all
 for(let i=0;i<4;i++){const m=p.locator('[data-case=it] [data-glass-item-more]');if(!await m.count())break;await m.first().focus();await p.keyboard.press('Enter');await p.waitForTimeout(400);await p.keyboard.press('End');await p.keyboard.press('Enter');await p.waitForTimeout(900);console.log('left',await rows('it'),await p.evaluate(()=>document.activeElement.tagName+' '+(document.activeElement.closest('li')?.textContent??'').slice(0,14)))}
 await S('none');await p.evaluate(()=>it.many(2));await p.waitForTimeout(600);await S('two again');await p.context().close()
 // chips
 p=await open('chips',O);await S('chips');await p.screenshot({path:__dirname+'/chips0.png'})
 for(const n of ['ch','cr','cc']){await p.evaluate(n=>{const w=window[n];w.del('r1')},n);await p.waitForTimeout(80);await p.evaluate(n=>window[n].del('r3'),n);await p.waitForTimeout(60);await p.evaluate(n=>window[n].add(1,{value:'r1',label:'Row number 1'}),n);await p.waitForTimeout(50)}
 await p.waitForTimeout(700);await S('chips quick')
 for(const n of ['ch','cr','cc'])await p.evaluate(n=>window[n].many(0),n);await p.waitForTimeout(700);await S('chips none');for(const n of ['ch','cr','cc'])await p.evaluate(n=>window[n].many(5),n);await p.waitForTimeout(700);await S('chips five');await p.context().close()
 // hidden
 p=await open('hidden',O);await p.evaluate(()=>{for(const n of ['hi','hd','hs','hc'])window[n].del('r1');ht.set(l=>l.slice(1))});await p.waitForTimeout(400);await p.evaluate(()=>{for(const n of ['hi','hd','hs','hc'])window[n].add(0,{value:'x',id:'x',name:'New',label:'Row number 77',n:1})});await p.waitForTimeout(300);await p.evaluate(()=>show(true));await p.waitForTimeout(700);await S('shown');await p.screenshot({path:__dirname+'/hidden.png',fullPage:true})
 await p.evaluate(()=>{show(false)});await p.waitForTimeout(200)
 const tr2=p.evaluate(()=>new Promise(r=>{const o=[],t=performance.now();const f=()=>{o.push([...document.querySelectorAll('[data-case]')].map(c=>Math.round(c.firstElementChild.getBoundingClientRect().height)).join('/'));performance.now()-t<700?requestAnimationFrame(f):r(o)};f()}))
 await p.evaluate(()=>{show(true);for(const n of ['hi','hd','hs','hc'])window[n].del('r2')});console.log('show+change',(await tr2).filter((_,i)=>i%3==0).join('  '));await S('end')
 await p.evaluate(()=>{for(const n of ['hd','hs','hc'])window[n].del('r3');show(false)});await p.waitForTimeout(500);await p.evaluate(()=>show(true));await p.waitForTimeout(500);await S('hidden mid way');await p.context().close()
}
