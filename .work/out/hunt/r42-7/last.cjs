module.exports = async ({ open, ok, settle }) => {
  for (const o of [{ nogl: true, touch: true, width: 390, height: 780 }, { nogl: true, width: 1280, height: 800 }]) {
    const p = await open('last/Last', o)
    console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('[data-c]')].map((e) => { const r = e.firstElementChild.getBoundingClientRect(), q = e.getBoundingClientRect(); return [e.dataset.c, Math.round(r.left - q.left), Math.round(r.width), Math.round(q.width)] }))), 'over', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth))
    const b = p.getByRole('button', { name: 'Sign' }); await (o.touch ? b.tap() : b.click()); await settle(p, 800); const d = p.getByRole('dialog')
    console.log(await d.getByRole('button').evaluateAll((x) => x.map((e) => (e.ariaLabel || e.textContent) + (e.disabled ? '-' : '') + ':' + Math.round(e.getBoundingClientRect().right)).join(', ')), JSON.stringify(await d.boundingBox()))
    const m = d.getByRole('button', { name: /more/i }); if (await m.count()) { await (o.touch ? m.first().tap() : m.first().click()); await settle(p, 700); console.log('more', await p.getByRole('menuitem').allInnerTexts(), await p.getByRole('dialog').last().getByRole('button').evaluateAll((x) => x.map((e) => e.ariaLabel || e.textContent).join(', '))) }
    await p.screenshot({ path: `${process.env.DIR}/l-${o.width}.png` }); await p.done()
  }
}
