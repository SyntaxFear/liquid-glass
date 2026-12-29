module.exports = async ({ open, ok, settle }) => {
  for (const name of ['Navbar', 'Header', 'Alone', 'Box']) for (const width of [1280, 390]) {
    const p = await open(`bar/${name}`, { nogl: true, width, height: 800, touch: width < 500 })
    await p.evaluate(() => { const b = document.querySelector('[data-box]'); if (b) b.scrollTop = 900; else scrollTo(0, 900) }); await settle(p, 500); await p.evaluate(() => window.more()); await settle(p, 500)
    const at = await p.evaluate(() => { const b = [...document.querySelectorAll('[data-slot=activity-feed] button')].find((x) => /1 new/.test(x.innerText)), r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { hit: b.contains(t), y: r.y, from: r.y - (document.querySelector('[data-box]')?.getBoundingClientRect().y ?? 0), s: scrollY } })
    ok(`${name} ${width}: what is new can be seen and pressed`, at.hit, JSON.stringify(at)); if (name === 'Alone' || name === 'Box') ok(`${name} ${width}: 12 px from the top, as before`, Math.abs(at.from - 12) < 2, at.from)
    if (at.hit) { await p.getByRole('button', { name: '1 new' }).click(); await settle(p, 500); ok(`${name} ${width}: it brings it`, await p.evaluate(() => document.activeElement.innerText.includes('Person 41') && document.activeElement.getBoundingClientRect().y >= 0), await p.evaluate(() => document.activeElement.getBoundingClientRect().y)) }
    await p.done()
  }
}
