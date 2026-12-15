const {page}=require('./h.cjs')
module.exports=async(k)=>{for(const reduced of [false,true])for(const kind of ['sort','kanban','listbox','tree','table','item']){try{const p=await page(k,'z-del',{reduced,q:'&k='+kind});console.log('=====',kind,reduced?'reduced':'');
 await p.evaluate(()=>{const f=[];const w=document.createTreeWalker(document.querySelector('#box'),NodeFilter.SHOW_TEXT);while(w.nextNode()){if(/^(Row|Name|Item)/.test(w.currentNode.data.trim()))f.push(w.currentNode.parentElement)}});
 const mark=()=>p.evaluate(()=>{const w=document.createTreeWalker(document.querySelector('#box'),NodeFilter.SHOW_TEXT);while(w.nextNode()){const t=w.currentNode.data.trim();if(/^(Row|Name|Item) ?/.test(t)&&/\d/.test(t))w.currentNode.parentElement.dataset.k=t}});await mark()
 const S='#box [data-k],#after'
 await p.watch(S,'yo');await p.evaluate(()=>rows(r=>r.filter(x=>x.id!=='v2')));await p.tick(700);await p.got('one goes',{log:false,max:30})
 await p.evaluate(()=>rows(all));await mark();await p.watch(S,'yo');await p.tick(700);await p.got('it comes back',{log:false,max:30});await p.context().close()}catch(e){console.log('ERR',e.message.slice(0,200))}}}
