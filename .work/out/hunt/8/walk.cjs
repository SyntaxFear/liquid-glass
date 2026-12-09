const fs=require('fs');const path=require('path');const D=__dirname
const all=(process.env.IDS||fs.readFileSync(D+'/../../../ids.txt','utf8')).trim().split(/[\s,]+/)
const [a,b]=(process.env.R||'0,999').split(',').map(Number)
const theme=process.env.THEME||'light'
module.exports=async({open})=>{
 const t0=Date.now()
 for(const id of all.slice(a,b)){
  if(Date.now()-t0>(+process.env.MAX||85000)){console.log('STOPPED before',id,all.indexOf(id));break}
  const p=await open(id,{nogl:true,theme}); const c=await p.context().newCDPSession(p)
  const out={id,stops:[],ax:[]}
  try{
  const tree=(await c.send('Accessibility.getFullAXTree')).nodes
  for(const n of tree){ if(n.ignored)continue; const role=n.role?.value,name=n.name?.value||''; if(/^(button|link|textbox|searchbox|combobox|slider|spinbutton|checkbox|radio|switch|tab|menuitem|option|listbox|menu|dialog|grid|tree|treeitem|radiogroup|group|toolbar|tablist|navigation|region|image|progressbar|alert|status|log|separator|meter)$/.test(role)) out.ax.push([role,name.slice(0,90),(n.properties||[]).filter(x=>/expanded|checked|pressed|selected|hasPopup|invalid|disabled|busy|orientation|readonly|required/.test(x.name)).map(x=>x.name+'='+x.value.value).join(' '), n.description?.value?.slice(0,60)||''])}
  await p.mouse.click(2,2)
  await p.evaluate(()=>{window.__seen=new Set()})
  for(let i=0;i<(+process.env.N||22);i++){
   await p.keyboard.press('Tab'); await p.waitForTimeout(190)
   const r=await p.evaluate(()=>{const e=document.activeElement; if(!e||e===document.body)return null; if(window.__seen.has(e))return 'seen'; window.__seen.add(e)
     const b=e.getBoundingClientRect(); const rings=[]
     const look=(el,ps,who)=>{const s=getComputedStyle(el,ps); if(ps&&(s.content==='none'||s.display==='none'))return; if(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0&&!/rgba\(.*, 0\)/.test(s.outlineColor))rings.push(`${who}${ps||''} outline ${s.outlineWidth} ${s.outlineColor} off ${s.outlineOffset} r ${s.borderRadius}`); if(/3px 0px|0px 0px 0px 2px|0px 0px 0px 4px|50, 145, 255/.test(s.boxShadow)&&/50, 145, 255/.test(s.boxShadow))rings.push(`${who}${ps||''} ring ${s.boxShadow.slice(0,160)} r ${s.borderRadius}`)}
     for(const ps of [null,'::before','::after'])look(e,ps,'self')
     let q=e.parentElement,k=1; while(q&&k<7&&q!==document.body){for(const ps of [null,'::before','::after'])look(q,ps,'up'+k);q=q.parentElement;k++}
     let n=0;for(const d of e.querySelectorAll('*')){if(n++>60)break;for(const ps of [null,'::before','::after'])look(d,ps,'in')}
     const pr=e.parentElement; if(pr)for(const d of pr.children)if(d!==e)look(d,null,'sib')
     return {tag:e.tagName.toLowerCase(),role:e.getAttribute('role')||'',slot:e.dataset.slot||'',type:e.getAttribute('type')||'',ti:e.tabIndex,title:e.title||'',desc:!!e.getAttribute('aria-describedby'),popup:e.getAttribute('aria-haspopup')||'',exp:e.getAttribute('aria-expanded')||'',box:[b.x,b.y,b.width,b.height].map(Math.round),rings,cls:typeof e.className==='string'?e.className.slice(0,60):''}})
   if(r===null||r==='seen'){ if(r===null)break; else {out.loop=true;break} }
   const {result}=await c.send('Runtime.evaluate',{expression:'document.activeElement'}); try{const x=(await c.send('Accessibility.getPartialAXTree',{objectId:result.objectId,fetchRelatives:false})).nodes[0]; r.ax=[x.role?.value,x.name?.value,x.description?.value||'']}catch{}
   const [x,y,w,h]=r.box; const pad=16; const cl={x:Math.max(0,x-pad),y:Math.max(0,y-pad)}; cl.width=Math.min(900,x+w+pad)-cl.x; cl.height=Math.min(760,y+h+pad)-cl.y
   if(cl.width>4&&cl.height>4){r.shot=`${id}-${theme}-${i}.png`; await p.screenshot({path:D+'/shots/'+r.shot,clip:cl}); r.clip=cl}else r.off=true
   out.stops.push(r)
  }}catch(e){out.err=e.message.slice(0,200)}
  fs.writeFileSync(`${D}/walk-${id}-${theme}.json`,JSON.stringify(out)); await p.context().close()
 }
}
