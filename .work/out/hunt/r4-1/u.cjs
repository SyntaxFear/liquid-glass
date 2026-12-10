process.env.BARS='1'
module.exports = async ({ open }) => {
  for (const [f, x] of [['sheet2', { phone: true }], ['side2', { width: 900, height: 800 }], ['dialog2', { width: 700, height: 800 }]]) for (const way of ['in', 'min', 'plain']) {
    if (f === 'dialog2' && way === 'in') continue
    const p = await open(`forms&f=${f}&way=${way}`, { nogl: true, theme: 'dark', ...x }); p.setDefaultTimeout(8000)
    await await p.waitForTimeout(700); console.log(f, way, await p.evaluate(() => { const b = [...document.querySelectorAll('[role=dialog] button')].at(-1).getBoundingClientRect(), d = document.querySelector('[role=dialog]').getBoundingClientRect(), s = [...document.querySelectorAll('[role=dialog] *')].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 2 && e.tagName !== 'TEXTAREA').map((e) => e.className.slice(0, 40) + ' ' + e.clientHeight + '/' + e.scrollHeight); return `save y ${Math.round(b.y)}-${Math.round(b.bottom)} of window ${innerHeight}, pane to ${Math.round(d.bottom)}, scrolls: ${s}` }))
    await p.screenshot({ path: __dirname + `/u-${f}-${way}.png` }); await p.close()
  }
}
