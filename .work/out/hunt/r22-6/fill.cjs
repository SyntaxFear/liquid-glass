module.exports = async ({ open, settle, ok }) => {
  for (const name of ['Column', 'Row']) {
    const p = await open('fill/' + name, { nogl: true }); await settle(p, 500)
    const r = await p.evaluate(() => { const a = document.querySelector('[data-slot=scroll-area-viewport]').getBoundingClientRect(), b = document.querySelector('b').getBoundingClientRect(); return { h: a.height, w: a.width, gap: b.top - a.bottom, rows: document.querySelectorAll('li').length } })
    ok(name + ' ' + JSON.stringify(r), name === 'Column' ? r.gap < 16 && r.h > 500 : Math.abs(r.h - 384) < 4 && r.w > 300 && r.rows < 60); await p.done()
  }
}
