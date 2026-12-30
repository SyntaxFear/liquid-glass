const SEL={equalizer:'[role=group]',stopwatch:'[aria-label=Run]',footer:'footer',pricing:'[aria-label=x]',booking:'[aria-label=Visit]',lock:'[data-box]'}
const parts=(process.env.P||'equalizer,stopwatch,magnifier,magprint,pricing,compare,footer,radar,wheel,wheels,ticket,bento,storage,booking,transfer,calculator,product,lock').split(',')
const places=(process.env.L||'base,col,row,row2,between,grid2,g1a,ga1,cell,cols,sticky,center,inherit,hidden').split(',')
module.exports = async ({ open, ok, settle }) => { const out={}
 for(const w of (process.env.W||'1000,390').split(',').map(Number)){ const p=await open('lay/Lay',{nogl:true,width:w,height:800,touch:w<500})
  for(const part of parts){ for(const pl of places){ 
   if(pl==='hidden'){ await p.evaluate(([part])=>window.use({part,place:'base',hidden:true}),[part]); await settle(p,250); await p.evaluate(([part])=>window.use({part,place:'base',hidden:false}),[part]); await settle(p,350)}
   else { await p.evaluate(([part,place])=>window.use({part,place}),[part,pl]); await settle(p,process.env.S?+process.env.S:220)}
   const m=await p.evaluate(()=>{ const x=document.querySelector('#x'); const T=/The road|^Title$|^Aside$|^Name$/
     let c=x.querySelector('[data-c]')?.firstElementChild ?? [...x.querySelectorAll('.contents,*')].find(e=>{const par=e.parentElement; return (par.matches('td,.sticky,.columns-2,.grid,.flex,.text-center')||par===x.firstElementChild||par===x)&&!T.test(e.textContent)&&!e.matches('table,tbody,tr,td,.sticky')&&(par===x.firstElementChild||par.matches('td')||par.matches('.sticky'))})
     const r=c.getBoundingClientRect(); const out=[]; const cut=[]; const lap=[]
     for(const e of c.querySelectorAll('*')){ const s=getComputedStyle(e); if(s.position==='fixed'&&e.offsetWidth<=1||e.offsetWidth<=1||s.visibility==='hidden'||e.closest('[aria-hidden=true]:not(svg)')&&!e.innerText) continue; const q=e.getBoundingClientRect(); if(!q.width||!q.height)continue; const txt=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()); if(txt&&(q.right>r.right+2||q.left<r.left-2||q.bottom>r.bottom+2)) out.push(e.textContent.slice(0,14)); if(txt&&e.scrollWidth>e.clientWidth+1&&s.overflowX!=='visible'&&s.display!=='inline')cut.push(e.textContent.slice(0,16)) }
     const side=x.querySelector('[data-side]'); return {w:Math.round(r.width),h:Math.round(r.height),pg:document.documentElement.scrollWidth-innerWidth,out:[...new Set(out)].slice(0,4).join('|'),cut:[...new Set(cut)].slice(0,4).join('|'),side:side?Math.round(side.getBoundingClientRect().width):undefined}})
   
   console.log(`${part} ${w} ${pl}: ${m.w}x${m.h}${m.pg>0?' PAGE+'+m.pg:''}${m.side!==undefined?' side '+m.side:''}${m.out?' OUT '+m.out:''}${m.cut?' cut '+m.cut:''}`)
   if(process.env.PIC) await p.screenshot({path:`${__dirname}/pic-${part}-${pl}-${w}.png`})
  }} await p.done() }
 for(const k in out) console.log('## '+k+'\n'+out[k].join('\n'))
}
