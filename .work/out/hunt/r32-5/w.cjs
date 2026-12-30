const fs=require('fs'),path=require('path'),lib=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const comps=(process.env.C||'follow').split(','), places=(process.env.P||'bottom,left,right,top,dialog,popover,tabs,accordion,collapsible,carousel,fixed,navbar').split(',')
module.exports = async ({ open, ok, browser }) => {
  const nogl=!process.env.GL
  const all=[]; for (const c of comps) { const files=process.env.ONE?all:[]
    for (const p of places) {
      const W=/^w/.test(p), pg = await open(W?`w/Width&c=${c.replace(/_/g,',')}&w=${p.slice(1).replace(/_/g,',')}${process.env.SIZE?'&size='+process.env.SIZE:''}`:`w/Where&c=${c.replace(/_/g,',')}&p=${p}`, { nogl, theme:process.env.TH||'light', width: W?(+process.env.VW||760):700, height: +process.env.VH||620, wait: W?(+process.env.T||1100):350, dir:process.env.DIRN||'ltr' })
      try {
        if(!W){ await pg.locator('[data-go]').first().click(); await pg.waitForTimeout(+process.env.T||1300) }
        const m = await pg.evaluate(() => { const one=document.querySelector('[data-one]'); const v=innerWidth, bad=[]; if(!one) return 'none'
          const r=one.getBoundingClientRect(); for (const e of one.querySelectorAll('*')) { if (e.closest('.sr-only,[aria-hidden=true],svg,table')) continue; const b=e.getBoundingClientRect(); if (b.width>2&&(b.right>r.right+3||b.left<r.left-3)) bad.push(`${e.tagName}.${(e.className+'').slice(0,40)} ${Math.round(b.left-r.left)}..${Math.round(b.right-r.right)}`) }
          const sc=[]; for (let e=one;e;e=e.parentElement) if (e.scrollTop||e.scrollLeft) sc.push(`${e.tagName}.${(e.className+'').slice(0,30)} t${e.scrollTop} l${e.scrollLeft}`)
          return JSON.stringify({ box:[r.left,r.top,r.width,r.height].map(Math.round), wide: document.documentElement.scrollWidth-document.documentElement.clientWidth, sc, bad:bad.slice(0,4), focus:(document.activeElement?.tagName+' '+(document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent||'').slice(0,20)) }) })
        console.log(c,p,m)
      } catch (e) { console.log(c,p,'ERR',e.message.slice(0,200)) }
      const f=path.join('/tmp',`r325-${c}-${p}.png`); await pg.screenshot({ path:f }); files.push([`${c} ${p}`,f]); await pg.done()
    }
    if(process.env.ONE){ if(c!==comps[comps.length-1]) continue }
    await lib.montage(browser, path.join(__dirname, `s-${process.env.ONE||c}${process.env.TAG||''}.png`), +process.env.COLS||4, +process.env.PX||480, files); files.forEach(([,f])=>fs.unlinkSync(f))
  }
}
