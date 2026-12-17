// Every component: a prop changed while it is there, against the same mounted anew; and back. PART=i/n GL=0
const P=require('./props.json');const slugOf={RangeSlider:'slider',CopyText:'copy-button',FileUploadButton:'file-upload',FileUploadAvatar:'file-upload',ChipRemove:'chip',StepperV:'stepper',ToolbarV:'toolbar',ListboxGlass:'listbox',AudioCard:'audio-player',ItemPanel:'item',EventMonth:'event-calendar',DateTime:'date-picker',SortableH:'sortable-list',AreaChart:'chart',LineChart:'chart',BarChart:'chart',DonutChart:'chart',TocPill:'table-of-contents',Toc:'table-of-contents',CompareV:'compare-slider'}
const slug=(id)=>slugOf[id]??id.replace(/(?<!^)([A-Z])/g,'-$1').toLowerCase()
const M=()=>{const R=(n)=>Math.round(n*2)/2;const o={}
 for(const c of document.querySelectorAll('[data-xcell]')){const b=c.getBoundingClientRect(),L=[]
  for(const e of c.querySelectorAll('*')){ if(/^(SCRIPT|STYLE|PATH|path|circle|rect|line|g|stop|defs|OPTION|CANVAS)$/.test(e.tagName)||e.closest('[data-glass-left],[data-glass-canvas]'))continue
   const s=getComputedStyle(e),r=e.getBoundingClientRect(); let own='';for(const n of e.childNodes)if(n.nodeType===3)own+=n.data
   const at=[...e.attributes].filter(a=>/^(role|aria-(?!labelledby|describedby|controls|activedescendant|owns|errormessage|details)|data-(size|variant|orientation|disabled|selected|state|tone)|disabled|tabindex|type|value|href|placeholder|required|readonly|hidden|inert)/.test(a.name)).map(a=>a.name+'='+a.value).sort().join(' ')
   L.push({t:e.tagName.toLowerCase()+'.'+(e.dataset.slot||e.getAttribute('role')||''),r:[R(r.x-b.x),R(r.y-b.y),R(r.width),R(r.height)],s:[s.color,s.backgroundColor,s.opacity,s.borderRadius,s.fontSize,s.visibility,s.translate,s.scale,s.clipPath,s.cursor,s.pointerEvents].join('|'),at,own:own.slice(0,60),v:e.value??''}) }
  o[c.dataset.xcell]={L,err:c.querySelector('[data-xerr]')?.textContent}}
 return o}
const cmp=(a,b,id)=>{ if(id==='Badge')return []; if(!a||!b)return ['missing']; if(a.err||b.err)return a.err===b.err?[]:['ERR '+(a.err||'')+' // '+(b.err||'')]; const d=[]
 if(a.L.length!==b.L.length)d.push(`n ${a.L.length} fresh ${b.L.length}: `+(()=>{let k=0;while(a.L[k]&&b.L[k]&&a.L[k].t===b.L[k].t)k++;return `${a.L[k]?.t} vs ${b.L[k]?.t}`})())
 else for(let k=0;k<a.L.length;k++){const x=a.L[k],y=b.L[k]; for(const f of ['t','r','s','at','own','v']){ const X=JSON.stringify(x[f]),Y=JSON.stringify(y[f]); if(X===Y)continue; if(f==='r'&&!(x.r[2]+x.r[3]+y.r[2]+y.r[3]))continue; if(f==='r'&&x.r.every((n,i)=>Math.abs(n-y.r[i])<=1))continue
   if(f==='s'){const A=x.s.split('|'),B=y.s.split('|');const w=A.map((q,i)=>q===B[i]?'':`${q} / ${B[i]}`).filter(Boolean).join('; ');d.push(`${x.t} s ${w}`)} else d.push(`${x.t} ${f} ${X} / ${Y}`) } }
 return d}
module.exports=async({open})=>{ const [n,of]=(process.env.PART||'1/1').split('/').map(Number)
 const p=await open('All',{nogl:!process.env.GL,width:700,height:900,wait:300}); const all=await p.evaluate(()=>({ids:window.ids,man:Object.fromEntries(Object.entries(window.man).map(([k,v])=>[k,v.length]))}))
 const ids=(process.env.IDS?process.env.IDS.split(','):all.ids.filter((_,i)=>i%of===n-1))
 const V={}; for(const id of ids){V[id]=[];const t=P[slug(id)]||{};for(const [k,{vals,def}] of Object.entries(t)){if(/tempo|pull|shake|shimmer|match$/.test(k))continue;for(const v of vals)if(String(v)!==def&&!(v===false&&def===''))V[id].push({[k]:v})} for(let i=0;i<(all.man[id]||0);i++)V[id].push(i)}
 const show=async(x,w)=>{await p.evaluate((x)=>window.show(x),x);await p.waitForTimeout(w)}
 await show({ids,p:{},k:0},2500); const base=await p.evaluate(M); let k=0; const max=Math.max(...Object.values(V).map(v=>v.length)); console.log(ids.length,'components',Object.values(V).flat().length,'changes',max,'rounds')
 const from=+process.env.FROM||0,to=+process.env.TO||max
 for(let q=from;q<Math.min(max,to);q++){ const props=Object.fromEntries(ids.filter(id=>V[id][q]!==undefined).map(id=>[id,V[id][q]])),on=Object.keys(props)
  await show({ids:on,p:{},k:++k},900); await show({ids:on,p:props,k},+process.env.W||1300); const a=await p.evaluate(M)
  await show({ids:on,p:{},k},+process.env.W||1300); const back=await p.evaluate(M)
  await show({ids:on,p:props,k:++k},+process.env.W||1300); const f=await p.evaluate(M)
  for(const id of on){const say=(w,d)=>d.length&&console.log(`${id} ${JSON.stringify(props[id])} ${w} ${d.length}: ${d.slice(0,+process.env.N||3).join(' ## ').slice(0,+process.env.C||420)}`); say('CHANGED',cmp(a[id],f[id],id)); say('BACK',cmp(back[id],base[id],id))}
 }
}
