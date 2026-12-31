// node shots.cjs-like scene: each Demo<slug> at 1280 and 390, light and dark, one sheet a component
module.exports = (scenes, name) => async ({ open, ok, settle }) => { const fs=require('fs')
 for (const s of scenes) for (const [w,t] of [[1280,'light'],[390,'dark']]) { const p = await open(`${name}/${s}`, { width:w, theme:t, height: w>500?800:844 }); await settle(p, 1500)
  const over = await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth); ok(`${s} ${w} no wider`, over<=0, over)
  await p.screenshot({ path: `${__dirname}/pic-${s}-${w}.png`, fullPage: true }); await p.done() } }
