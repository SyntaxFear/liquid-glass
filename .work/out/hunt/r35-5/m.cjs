const fs=require('fs')
module.exports = async ({ open, ok, settle }) => {
  const C=(process.env.C||'').split(',').filter(Boolean), W=+(process.env.W||390)
  const p = await open('m/Lay', { nogl: true, width: W, height: 800, wait: 300 })
  const Ls=['base','hiddenbase','col','colshrink','row','between','grid2','gridfr','gridauto','cell','columns','sticky','center','xs','tight','upper','nowrap','bold','itemscenter','track']
  for (const c of C) { let base; for (const l of Ls) {
    if (l==='hiddenbase'){ await p.evaluate((s)=>window.show(s),{c,l:'base',hidden:true}); await settle(p,250); await p.evaluate((s)=>window.show(s),{c,l:'base',hidden:false}) } else { await p.evaluate(()=>window.show(null)); await p.evaluate((s)=>window.show(s),{c,l}) }
    await settle(p, 450)
    const r = await p.evaluate(()=>{ const L=document.querySelector('[data-l]'), it=L.firstElementChild, b=it.getBoundingClientRect(), t=document.querySelector('[data-t]')?.getBoundingClientRect(); const out=[]; for (const e of it.querySelectorAll('*')) { const s=getComputedStyle(e); if (e.closest('.sr-only,table')||s.visibility==='hidden') continue; if (e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())) { const q=document.createRange(); q.selectNodeContents(e); const r=q.getBoundingClientRect(); if (r.width&&(r.right>b.right+2||r.left<b.left-2)) out.push('OUT:'+e.textContent.slice(0,20)+' '+Math.round(r.left-b.left)+'..'+Math.round(r.right-b.right)); if (/hidden|clip/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+1) out.push('CUT:'+e.textContent.slice(0,20)) } } return { w:Math.round(b.width), h:Math.round(b.height), t:t&&Math.round(t.width), page:document.documentElement.scrollWidth-innerWidth, tr:t&&Math.round(t.right), out:[...new Set(out)].slice(0,4) } })
    if(l==='base') base=r
    console.log(c.padEnd(10),l.padEnd(11),`${r.w}x${r.h}`.padEnd(10),'text',r.t??'-',r.page>0?`PAGE+${r.page}`:'',r.out.join(' | '))
  } }
  await p.done()
}
