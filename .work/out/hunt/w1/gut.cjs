process.env.BARS='1'
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs');
(async()=>{for(const eng of ['chromium','firefox'])for(const dir of ['ltr','rtl']){let b;try{b=await L.launch(eng)}catch(e){console.log(eng,e.message.slice(0,200));continue}
const p=await b.newPage({viewport:{width:600,height:400}});
await p.setContent(`<html dir=${dir}><body style="margin:0;background:#fff;height:2000px"><div style="background:#0a0;height:40px;position:fixed;top:0;inset-inline:0"></div><div style="background:#c80;height:60px;margin-top:60px"></div></body></html>`)
const st=()=>p.evaluate(()=>{const d=document.documentElement,r=d.getBoundingClientRect();return [innerWidth,d.clientWidth,r.left,r.right,d.clientLeft].join()})
console.log(eng,dir,'before',await st())
await p.evaluate(()=>{const d=document.documentElement;d.style.overflow='hidden';d.style.scrollbarGutter='stable'})
console.log('locked',await st())
const strip=async n=>{const f=`g-${eng}-${dir}-${n}.png`;await p.screenshot({path:f});const q=await b.newPage();const o=await q.evaluate(async s=>{const i=new Image;i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas');c.width=600;c.height=400;const x=c.getContext('2d');x.drawImage(i,0,0);return [0,8,300,580,590,599].map(X=>[20,90,300].map(Y=>[...x.getImageData(X,Y,1,1).data].slice(0,3).join('.')).join(' ')).join(' | ')},require('fs').readFileSync(f).toString('base64'));await q.close();console.log(n,o)}
await strip('plain')
await p.evaluate(()=>{const e=document.createElement('div');e.id='o';e.style.cssText='position:fixed;inset:0 -15px;background:rgba(0,0,0,.3)';document.body.append(e)});await strip('over')
await p.evaluate(()=>{const e=document.querySelector('#o');e.popover='manual';e.style.cssText+=';margin:0;border:0;width:auto;height:auto;padding:0';e.showPopover()});await strip('popover')
await p.evaluate(()=>{document.querySelector('#o').remove();const e=document.createElement('dialog');document.body.append(e);const s=document.createElement('style');s.textContent='dialog::backdrop{background:rgba(0,0,0,.3);inset:0 -15px}';document.head.append(s);e.showModal()});await strip('dialog')
await b.close()}})()
