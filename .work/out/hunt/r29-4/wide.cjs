module.exports = async ({ open, ok, settle }) => {
  for (const S of ['Form', 'Dlg']) for (const w of [390, 360, 1000]) for (let i = 0; i < 2; i++) {
    const p = await open(`wide/${S}&demo=glass-comment-thread-basic`, { width: w, height: 844, touch: w < 500, nogl: true, wait: 500 + i * 1500 })
    if (S === 'Dlg') { await p.getByRole('button', { name: 'Open', exact: true }).click(); await settle(p, 800) }
    const r = await p.evaluate(() => { const W = innerWidth, out = []; for (const e of document.querySelectorAll('body *')) { const b = e.getBoundingClientRect(); if (b.right > document.documentElement.clientWidth + 1 && b.width) out.push(e.tagName + '.' + String(e.className?.baseVal ?? e.className).slice(0, 90) + ' ' + Math.round(b.left) + '..' + Math.round(b.right)) } return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, iw: W, n: out.length, out: out.slice(0, 8) } })
    ok(`${S} ${w} ${i}`, r.sw <= r.cw, JSON.stringify(r)); if (!i) await p.screenshot({ path: `${__dirname}/${process.env.PATCH ? 'new' : 'old'}-${S}-${w}.png` }); await p.close()
  }
}
