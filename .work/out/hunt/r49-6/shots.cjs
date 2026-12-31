const L = require('./lib.cjs')
// every demo of the list by place: overflow, height, picture
module.exports = async ({ open, ok, settle }) => { const ids = process.env.IDS.split(','), hows = (process.env.HOWS || 'App,Sheet,Dialog,Popover').split(','), W = +(process.env.W || 390)
  for (const how of hows) { const p = await open('g/All', { nogl: process.env.GL ? false : true, touch: true, width: W, height: 760, theme: process.env.TH || 'light' })
    for (const id of ids) { await p.evaluate(([i, h]) => { shut.length = 0; show(i, h) }, [id, how]); await settle(p, 1500)
      const o = await p.evaluate(() => { const i = document.querySelector('[data-inside]'), r = i.getBoundingClientRect(); const wide = [...i.querySelectorAll('*')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.right > innerWidth + 1 || q.left < -1) && !e.closest('[aria-hidden]') && getComputedStyle(e).position !== 'absolute' }).slice(0, 3).map((e) => e.tagName + '.' + String(e.className.baseVal ?? e.className).slice(0, 40)); return { page: document.documentElement.scrollWidth, w: Math.round(r.width), h: Math.round(r.height), wide, shut: shut.join() } })
      console.log(how, id, JSON.stringify(o)); await p.screenshot({ path: `${L.F}s-${how}-${id}${process.env.GL ? '-gl' : ''}.png` })
      if (how !== 'App') { await p.evaluate(() => hide()); await settle(p, 700) } }
    await p.done() } }
