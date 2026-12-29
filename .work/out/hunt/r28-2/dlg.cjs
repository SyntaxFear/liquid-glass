const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const s of ['M2', 'M6', 'M20', 'A20', 'C20', 'OwnBlock', 'OwnFlex']) for (const [w, h] of [[390, 664], [844, 390], [1280, 720]]) {
    const p = await open('dlg/' + s, { nogl: true, width: w, height: h, quiet: true }); await p.waitForTimeout(400)
    const r = await p.evaluate(() => { const b = document.querySelector('[data-n]').firstElementChild.getBoundingClientRect(), d = document.querySelector('[role=dialog]'), t = d.getBoundingClientRect(), k = [...d.children].map((e) => e.getBoundingClientRect()).filter((x) => x.height), q = d.querySelector('p').getBoundingClientRect(); return { w: Math.round(b.width), h: Math.round(b.height), words: Math.round(q.height), over: Math.round(Math.max(...k.map((x) => x.bottom)) - t.bottom) } })
    ok(`${s} ${w}x${h}`, Math.abs(r.w / r.h - 1.5) < 0.05 && r.over <= 0, JSON.stringify(r))
    if (s === 'M6' && w === 390) await p.screenshot({ path: `${D}/dlg${process.env.PATCH ? '-patched' : ''}.png` })
    await p.done()
  }
}
