const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, G = !!process.env.GL, N = 'r' + (T ? 't' : 'm') + (G ? 'g' : '') + (process.env.DIRR || '')
  const p = await open('race/App', { nogl: !G, width: T ? 390 : 1000, height: T ? 844 : 760, touch: T, lang: process.env.LANGU || 'de', dir: process.env.DIRR || 'ltr', theme: process.env.TH || 'light', quiet: true, timeout: G ? 50000 : undefined })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = async (l) => { await l.scrollIntoViewIfNeeded(); return T ? l.tap() : l.click() }, m = G ? 1500 : 0
  await pic(1); await step('fold', () => go(b(/Erste Schritte ?0 von 2/)), 700 + m); await step('unfold', () => go(b(/Erste Schritte ?0 von 2/)), 700 + m); await step('weg', () => go(b('Weg damit')), 700 + m); await step('wieder', async () => { await go(b('Erste Schritte')); await settle(p, 500); await pic('0w'); await p.evaluate(() => scrollTo(0, 0)) }, 700 + m); await step('start', () => go(b('Startschuss')), 1900 + m); await pic(2); await step('open 2', () => go(b(/Bodo/)), 900 + m); await pic(3); await step('ziel', () => go(b('Im Ziel')), 1300 + m); await pic(4)
  await step('laden', () => go(b('Laden')), 1200); await step('nicht da', () => go(b('Startnummer laden')), 1200); await pic(5)
  if (!G) {
  await step('anmelden', () => go(b('5 Kilometer anmelden')), 900); await step('lesen', () => p.evaluate(() => { const t = document.querySelector('#terms'); t.scrollTop = 120 }), 600); await pic(6); await step('ja', () => go(b('Ja')), 1100); await pic(7)
  await step('von', () => go(b(/^Von/)), 900); await pic(8); await step('zurück', () => go(b('Previous')), 700); await step('nov', () => go(p.getByRole('gridcell', { name: /Nov/ })), 900); await step('bis', () => go(b(/^Bis/)), 900); await step('leeren', () => go(b('Leeren')), 900); await pic(9) }
  await step('zelt', async () => { await go(p.getByRole('checkbox', { name: /^B 2/ })); await go(p.getByRole('checkbox', { name: /^A 3/ })) }, 600 + m); await pic(10)
  await step('phone', async () => { const s = p.getByRole('slider', { name: /./ }).last(); await s.focus(); await p.keyboard.press('End') }, 1200 + m); await pic(11); await step('sperren', () => go(b('Sperren')), 1000 + m)
  await step('nehmen', () => go(b(/Nehmen Erwachsen|Nehmen/).last()), 1200 + m); await pic(12); await step('foot', async () => { await go(b('Weg damit')); await settle(p, 500); await p.locator('footer').scrollIntoViewIfNeeded(); await p.evaluate(() => scrollTo(0, 1e6)); await settle(p, 500 + m); if (T) { await go(b('Lauf')); await settle(p, 500); await go(b('Verein')) } }, 800 + m); await pic(13)
  await p.done()
}
