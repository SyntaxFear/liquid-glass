process.env.DIR = __dirname; const lib = require('../../../tools/scenes.cjs')
lib.run('main', ['hand'], async ({ open, ok, settle }) => {
  for (const [v, m] of Object.entries({ pe: { cls: 'pointer-events-none', own: 'pointer-events-auto' }, per: { cls: 'pointer-events-none', per: 'pointer-events-auto' } })) for (const n of ['lang', 'icon', 'island']) {
    const p = await open('hand/Wrapped', { nogl: true, width: 1400, height: 1150 })
    await p.evaluate((o) => window.put(o), { ...m, only: [n] }); await settle(p, 800)
    await p.locator(`[data-p=${n}] button`).first().click().catch((e) => console.log('trigger', e.message.slice(0, 100))); await settle(p, 1200)
    const r = await p.evaluate(() => { const i = document.querySelector('[role=menuitemradio],[role=gridcell],[role=dialog] button'); if (!i) return 'none'; const b = i.getBoundingClientRect(), h = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); const up = []; for (let e = i; e; e = e.parentElement) up.push(`${e.tagName}.${String(e.className).slice(0, 70)} [${getComputedStyle(e).pointerEvents}]`); return { hit: h?.outerHTML.slice(0, 100), in: i.contains(h), up } })
    ok(`${v} ${n}: what it opened can be pressed`, r.in === true, JSON.stringify(r, null, 1).slice(0, 1800)); await p.done()
  }
})
