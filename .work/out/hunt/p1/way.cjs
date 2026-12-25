// The rectangle of a popup on every frame of opening and at rest, and what its list says: to compare two trees.
const fs=require('fs')
module.exports = async ({ open }) => {
  const T=process.env.TREE, res={}
  const ids=(process.env.IDS||'glass-menu-basic,glass-menu-options,glass-menu-sides,glass-dropdown-menu-basic,glass-dropdown-menu-stretch,glass-dropdown-menu-group,glass-select-basic,glass-select-search,glass-popover-basic').split(',')
  for (const d of ids) for (const gl of (process.env.GL||'0').split(',')) {
    const p=await open(d,{nogl:gl==='0',width:900,height:820}); 
    const n=Math.min(4,await p.locator('[data-stage] [aria-haspopup]').count())
    for(let i=0;i<n;i++){
      const t=p.locator('[data-stage] [aria-haspopup]').nth(i)
      await t.click(); await p.waitForTimeout(1500)
      const snap=()=>p.evaluate(()=>[...document.querySelectorAll('[data-glass-popup]')].filter(e=>e.getBoundingClientRect().height>2&&e.checkVisibility()).map(e=>{const r=x=>{const b=x.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(v=>+v.toFixed(2)).join()};return {box:r(e),side:e.dataset.side,rows:[...e.querySelectorAll('[role^=menuitem],[role=option],[data-glass-item],button,svg')].map(r),list:r(e.querySelector('[data-glass-list],[role=listbox]')),bar:!!e.querySelector('[data-glass-scroll-bar][data-visible]')}}))
      const at=await snap()
      if(process.env.HOVER){await p.mouse.move(+at[0].box.split(',')[0]+30,+at[0].box.split(',')[1]+30)}
      await p.keyboard.press('Escape'); await p.waitForTimeout(900)
      const left=await p.evaluate(()=>[...document.querySelectorAll('[data-glass-popup]')].map(e=>getComputedStyle(e).display+Math.round(e.getBoundingClientRect().height)))
      res[`${d} ${i} gl${gl}`]={at,left}
    }
    await p.context().close()
  }
  fs.writeFileSync(`${__dirname}/way-${T}.json`,JSON.stringify(res,null,1)); console.log(Object.keys(res).length)
}
