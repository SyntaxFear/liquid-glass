const L = require('./lib.cjs')
module.exports = async ({ open }) => { const [app, theme, w] = process.env.V.split(','), p = await open(app + '/App', { theme, width: +w || 1280, height: +w ? 780 : 860, touch: !!+w, wait: 4000 }); const ev = (f) => p.evaluate(f), b = (n, r = 'button') => p.getByRole(r, { name: n }).first(), c = async (n, r) => { await b(n, r).click({ timeout: 20000 }); await p.waitForTimeout(2500) }
  const id = `${app}-${theme}-`, shot = (n) => L.shot(p, id + n)
  const go = { gym: async () => { await c('Done, 40 points'); await c(/^Rest/); await shot(1); await p.keyboard.press('Escape'); await c('Me', 'tab'); await shot(2) },
    fest: async () => { await shot(1); await c('Accept all'); await c('Shop', 'radio'); await ev(() => scrollTo(0, 260)); await p.waitForTimeout(2500); await shot(2) },
    pod: async () => { await c(/^Statement/); await c(/^Month/); await shot(1); await p.keyboard.press('Escape'); await c(/^Letters/); await shot(2) },
    claim: async () => { await c('Got it'); await ev(() => { location.hash = '1'; mount(false); setTimeout(() => mount(true), 50) }); await p.waitForTimeout(2500); await c('Select all', 'checkbox'); await p.getByRole('slider').first().focus(); await p.keyboard.press('End'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(1500); await shot(1); await ev(() => { location.hash = '4'; mount(false); setTimeout(() => mount(true), 50) }); await p.waitForTimeout(3000); await shot(2) },
    chess: async () => { await c(/^Nona against/); await shot(1); await p.keyboard.press('Escape'); await c('Sign up'); await shot(2) } }
  await go[app](); await p.done() }
