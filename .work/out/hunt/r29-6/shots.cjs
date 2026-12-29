const fs = require('fs')
module.exports = async ({ open, ok }) => {
  const list = process.env.L.split(',')
  for (const d of list) {
    const p = await open(`demos/${process.env.F || 'Dialog'}/${d}`, { theme: process.env.TH || 'light', width: 390, height: 780, wait: 1500 })
    const o = await p.evaluate(() => { const v = document.querySelector('[role=dialog]') ?? document.body; const r = v.getBoundingClientRect(); return { page: document.documentElement.scrollWidth - innerWidth, over: [...v.querySelectorAll('*')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.right > innerWidth + 1 && getComputedStyle(e).position !== 'absolute' }).slice(0, 3).map((e) => e.className.toString().slice(0, 60)), side: v.scrollWidth - v.clientWidth } })
    console.log(d, JSON.stringify(o)); await p.screenshot({ path: __dirname + `/s-${d}.png` }); await p.done()
  }
}
