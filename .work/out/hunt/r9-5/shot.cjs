// shots of whole sheets + measures. S=ids THEME=dark,light
const fs=require('fs')
module.exports=async({open})=>{for(const id of process.env.S.split(','))for(const theme of (process.env.THEME||'dark').split(',')){
 const p=await open(id,{theme,width:1240,height:900});await p.addStyleTag({content:'#root{max-width:none!important}'});await p.waitForTimeout(+process.env.WAIT||5000)
 const h=await p.evaluate(()=>document.documentElement.scrollHeight);await p.setViewportSize({width:1240,height:Math.min(h,2000)});await p.waitForTimeout(3500)
 await p.screenshot({path:`${__dirname}/${id}-${theme}.png`})
 const m=await p.evaluate(()=>[...document.querySelectorAll('[data-cell]')].map(c=>{const r=e=>e.getBoundingClientRect(),v=e=>{const b=r(e),s=getComputedStyle(e);return b.width>4&&b.height>4&&s.visibility!='hidden'&&!e.closest('[data-cap]')}
  const eff=e=>{let o=1;for(let n=e;n&&n!==c;n=n.parentElement)o*=+getComputedStyle(n).opacity;return +o.toFixed(2)}
  const host=[...c.querySelectorAll('[data-glass-host],button')].filter(v)[0]
  const H=host&&r(host)
  const t=[];const w=document.createTreeWalker(c,4);while(w.nextNode()){const e=w.currentNode.parentElement;if(!w.currentNode.data.trim()||!v(e)||e.closest('.sr-only,style,script'))continue;const s=getComputedStyle(e);t.push([w.currentNode.data.trim().slice(0,12),s.fontSize,s.fontWeight,s.color.replace(/ /g,''),eff(e),H?Math.round(r(e).left-H.left):''].join('|'))}
  const inp=[...c.querySelectorAll('input,textarea,[contenteditable]')].filter(v).slice(0,2).map(e=>{const s=getComputedStyle(e),q=getComputedStyle(e,'::placeholder');return ['in',s.fontSize,s.fontWeight,s.color.replace(/ /g,''),eff(e),'ph',q.color.replace(/ /g,''),q.opacity,'pl',H?Math.round(r(e).left-H.left+parseFloat(s.paddingLeft)):''].join('|')})
  const sv=[...c.querySelectorAll('svg')].filter(v).slice(0,6).map(e=>{const b=r(e);return `${b.width.toFixed(1)}o${eff(e)}sw${e.getAttribute('stroke-width')||e.querySelector('[stroke-width]')?.getAttribute('stroke-width')||''}${H?`@${Math.round(b.left-H.left)}/${Math.round(H.right-b.right)}`:''}`})
  return {n:c.dataset.cell,host:H?[H.width,H.height].map(Math.round).join('x')+' r'+getComputedStyle(host).borderRadius:'',cur:host?[...new Set([...c.querySelectorAll('button,input,a')].filter(v).map(e=>getComputedStyle(e).cursor))].join():'',t:[...new Set(t)].slice(0,7),inp,sv}}))
 fs.writeFileSync(`${__dirname}/${id}-${theme}.json`,JSON.stringify(m));console.log('##',id,theme);for(const x of m)console.log(x.n,'·',x.host,'·',x.cur,'· T',x.t.join('  '),'· I',x.inp.join('  '),'· S',x.sv.join(' '));await p.context().close()}}
