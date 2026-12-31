module.exports = async ({ open, ok, settle }) => {
  const S = process.env.S
  for (const touch of [false, true]) {
    let seed = 7; const r = (n) => (seed = (seed * 1103515245 + 12345) % 2147483648) % n
    const p = await open(S + '/App', { nogl: true, width: touch ? 390 : 1200, height: 860, touch, quiet: true, wait: 1200 })
    for (let i = 0; i < 60; i++) {
      const at = await p.evaluate((n) => { const all = [...document.querySelectorAll('button,[role=option],[role=treeitem],[role=tab],[role=radio],[role=menuitem],input,textarea,a[href]')].filter((e) => { const b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2; const h = document.elementFromPoint(x, y); return b.width && h && (e.contains(h) || h.contains(e)) }); const e = all[n % all.length]; if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2] }, r(1e6))
      if (at) await (touch ? p.touchscreen.tap(...at) : p.mouse.click(...at)); if (i % 7 === 3) await p.keyboard.type('4a'); if (i % 13 === 12) await p.keyboard.press('Escape'); await settle(p, 150)
      const w = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (w > 0) { ok(`${S} ${touch}: never wider`, false, `${i}: ${w}`); await p.screenshot({ path: `${__dirname}/../../monkey-${S}.png` }); break }
    }
    const e = [...new Set(p.errs)].filter((m) => !/offline|no line|bank/.test(m)); ok(`${S} ${touch ? 'finger' : 'mouse'}: nothing in the console`, !e.length, e.join(' // ').slice(0, 900)); await p.done()
  }
}
