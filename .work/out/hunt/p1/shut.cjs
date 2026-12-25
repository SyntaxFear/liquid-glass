// With the glass drawn: what the engine writes on the list and the surface while it opens and shuts, by time.
const fs=require('fs')
module.exports = async ({ open }) => {
  const T=process.env.TREE, out={}
  for (const d of (process.env.IDS).split(',')) {
    const p=await open(d,{width:700,height:700})
    const t=p.locator('[data-stage] [aria-haspopup]').first()
    await p.evaluate(()=>{ window.log=[]; const f=()=>{ const e=[...document.querySelectorAll('[data-glass-popup]')].find(e=>e.getBoundingClientRect().height>2); if(e){const l=e.querySelector('[data-glass-list],[role=listbox]'),r=x=>{const b=x.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(v=>+v.toFixed(1))}, c=getComputedStyle(l); window.log.push({t:performance.now(),box:r(e),list:r(l),clip:c.clipPath,op:+(+c.opacity).toFixed(2),ov:c.overflowY,arr:e.hasAttribute('data-glass-arriving'),scrolls:l.scrollHeight-l.clientHeight,rows:[...e.querySelectorAll('[role^=menuitem],[role=option]')].map(x=>+(+getComputedStyle(x).opacity).toFixed(1)).join()})} requestAnimationFrame(f)}; requestAnimationFrame(f)})
    await t.click(); await p.waitForTimeout(2500); const n=await p.evaluate(()=>{const k=log.length;return k}); await p.mouse.click(8,8); await p.waitForTimeout(2000)
    out[d]=await p.evaluate((n)=>({open:log.slice(0,n),shut:log.slice(n)}),n); await p.context().close()
    const o=out[d], sig=a=>{const s=[];for(const x of a){const k=JSON.stringify([x.box]);if(s.at(-1)!==k)s.push(k)}return s.length}
    const lm=a=>[Math.min(...a.map(x=>x.list[0])),Math.max(...a.map(x=>x.list[3]))]
    console.log(T,d,'open',o.open.length,'boxes',sig(o.open),'list',lm(o.open).join(),'| shut',o.shut.length,'boxes',sig(o.shut),'list x '+[Math.min(...o.shut.map(x=>x.list[0])),Math.max(...o.shut.map(x=>x.list[0]))]+' y '+[Math.min(...o.shut.map(x=>x.list[1])),Math.max(...o.shut.map(x=>x.list[1]))]+' h '+[Math.min(...o.shut.map(x=>x.list[3])),Math.max(...o.shut.map(x=>x.list[3]))],'took',Math.round(o.shut.at(-1).t-o.shut[0].t))
  }
  fs.writeFileSync(`${__dirname}/anim-${T}.json`,JSON.stringify(out))
}
