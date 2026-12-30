module.exports = async ({ open, ok, settle }) => {
  const p = await open('e4/MaText', { nogl: true, width: 640, height: 900 }); const m = p.getByLabel('Lupe md')
  const at = () => m.evaluate((e) => { const t = [...e.parentElement.querySelectorAll('*')].map((x) => x.style?.transform).find((x) => /^translate/.test(x || '')); return (/translate\(([-\d.]+)px/.exec(t) || [])[1] * 1 })
  const r = await at(); await m.focus(); await p.keyboard.press('Enter'); await settle(p, 700); const a = await at(); await p.keyboard.press('ArrowRight'); await settle(p, 700); const b = await at(); await p.keyboard.press('Shift+ArrowRight'); await settle(p, 700); const c = await at(); ok('Enter, an arrow, Shift four times', b > a && Math.abs((c - b) / (b - a) - 4) < 0.1, JSON.stringify([r, a, b, c])); await p.keyboard.press('Escape'); await settle(p, 900); ok('Escape: back to its rest', Math.abs((await at()) - r) < 2 && (await m.getAttribute('aria-pressed')) === 'false', await at()); await p.done()
}
