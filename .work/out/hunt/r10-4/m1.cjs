// AT=plain,dis,... : what each control is in each state. Then what a user does to it.
const fs=require('fs')
const probe=(e)=>{const vis=(n)=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return r.width>1&&r.height>1&&s.visibility!=='hidden'}
 const f=e.querySelector('form');if(!f)return {broke:e.textContent.slice(0,200)}
 const fd=[...new FormData(f)].map(([k,v])=>k+'='+(v instanceof File?`file:${v.name}:${v.size}`:String(v).slice(0,40)))
 const eff=(n)=>{let o=1;for(;n&&n!==e;n=n.parentElement)o*=+getComputedStyle(n).opacity;return +o.toFixed(2)}
 const ops=new Set(),w=document.createTreeWalker(f,4);while(w.nextNode()){const n=w.currentNode.parentElement;if(w.currentNode.data.trim()&&vis(n)&&!n.closest('.sr-only,style,label[data-slot=field-label],[data-slot=field-label]'))ops.add(eff(n))}
 for(const n of f.querySelectorAll('input:not([type=hidden]),textarea,select'))if(vis(n)&&(n.value||n.placeholder))ops.add('i'+eff(n))
 const ctl=[...f.querySelectorAll('input:not([type=hidden]),textarea,select,button,[role]:not([role=presentation]):not([role=img]),[tabindex]')].filter(n=>vis(n)&&!n.closest('[aria-hidden=true]'))
 const A=['aria-disabled','aria-readonly','aria-invalid','aria-required','aria-errormessage']
 const at={};for(const n of ctl)for(const a of [...A,'disabled','readonly','required'])if(n.hasAttribute(a)){const v=n.getAttribute(a);const k=a+(v&&v!=='true'&&a!=='aria-errormessage'?'='+v:'');const r=n.getAttribute('role')||n.tagName.toLowerCase();(at[k]??={})[r]=(at[k][r]||0)+1}
 const tab=ctl.filter(n=>n.tabIndex>=0&&!n.disabled&&!n.matches(':disabled')).map(n=>n.getAttribute('role')||n.tagName.toLowerCase())
 const cur=[...new Set(ctl.slice(0,12).map(n=>getComputedStyle(n).cursor))]
 return {fd,ops:[...ops],at:Object.entries(at).map(([k,v])=>k+':'+Object.entries(v).map(x=>x.join('')).join('+')),tab:tab.length+':'+[...new Set(tab)].join('+'),cur}}
const ids=process.env.ONLY
module.exports=async({open})=>{const all={};for(const at of process.env.AT.split(',')){const p=await open('Vals',{at:at+(ids?'~'+ids:''),nogl:!process.env.GL,theme:process.env.THEME||'light',width:1240,height:900,wait:process.env.GL?6000:1800})
 const cells=await p.locator('[data-cell]').all();all[at]={};for(const c of cells){const id=await c.getAttribute('data-cell');all[at][id]=await c.evaluate(probe)}
 if(process.env.PIC){const h=await p.evaluate(()=>document.documentElement.scrollHeight);await p.setViewportSize({width:1240,height:Math.min(h,3400)});await p.waitForTimeout(process.env.GL?5000:600);await p.screenshot({path:`${__dirname}/v-${at}-${process.env.THEME||'light'}${process.env.GL?'':'-nogl'}.png`,fullPage:true})}
 await p.context().close()}
 const names=Object.keys(Object.values(all)[0]);for(const n of names){console.log('#',n);for(const at in all){const r=all[at][n];console.log('  ',at.padEnd(7),r.broke?'BROKE '+r.broke:`FD[${r.fd}] op[${r.ops}] tab ${r.tab} cur ${r.cur} | ${r.at.join(' ')}`)}}}
