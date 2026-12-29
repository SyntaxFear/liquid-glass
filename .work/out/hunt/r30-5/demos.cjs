// The docs' demos in use, with glass: node try.cjs main demos.cjs with D=<slug>, dark on a phone and light wide
const fs = require('fs'), path = require('path'), L = require('../../../tools/lib.cjs')
const b = (n) => (p) => p.getByRole('button', { name: n }).first().click()
const it = (role, n) => (p) => p.getByRole(role, { name: n }).first().click()
const k = (...x) => async (p) => { for (const y of x) await p.keyboard.press(y) }
const plot = (x, y) => async (p) => { const e = p.locator('[data-stage] .touch-pan-y').first(); await e.scrollIntoViewIfNeeded(); const r = await e.boundingBox(); await p.mouse.move(r.x + r.width * x - 9, r.y + r.height * y); await p.mouse.move(r.x + r.width * x, r.y + r.height * y, { steps: 3 }) }
const D = {
  'scatter-plot': [['scatter-plot-basic', plot(0.3, 0.4), plot(0.95, 0.6)], ['scatter-plot-bubbles', plot(0.6, 0.4), it('radio', '2026'), plot(0.4, 0.5)]],
  'share-sheet': [['share-sheet-basic', b('Share'), b('Copy link'), b('Ana Beridze')], ['share-sheet-sending', b('Send'), async (p) => { await b(/Omar/)(p); await p.waitForTimeout(400) }, async (p) => p.waitForTimeout(2500)]],
  'user-menu': [['user-menu-basic', b(/Account/), k('Escape')], ['user-menu-navbar', b(/Account/), it('menuitem', 'Settings')], ['user-menu-accounts', b(/Account/), async (p) => p.getByRole('menuitemradio').last().click()]],
  'language-switcher': [['language-switcher-basic', b(/Language/), async (p) => p.getByRole('menuitemradio').nth(2).click()], ['language-switcher-footer', b(/Language/), async (p) => p.getByRole('menuitem').nth(2).click()]],
  'workspace-switcher': [['workspace-switcher-basic', b(/Workspace/), it('menuitemradio', /North/), async (p) => p.waitForTimeout(1200)], ['workspace-switcher-sidebar', b(/Workspace/), async (p) => p.getByRole('menuitemradio').last().click()]],
  'workspace-side': [['workspace-switcher-sidebar', async (p) => { if (!process.env.W) await p.getByRole('button', { name: /sidebar/i }).first().click() }, async (p) => p.getByRole('button', { name: /Workspace/ }).last().click(), async (p) => p.getByRole('menuitemradio').last().click(), k('Escape')]],
  'duration-picker': [['duration-picker-basic', async (p) => { await p.locator('[data-wheel]').first().focus(); await k('ArrowDown', 'ArrowDown')(p) }, async (p) => p.locator('[data-stage] button').last().click()], ['duration-picker-form', b('Save'), async (p) => { await p.locator('[data-wheel]').first().focus(); await k('ArrowDown')(p) }, b('Save')]],
  'sankey-chart': [['sankey-chart-basic', plot(0.35, 0.5), plot(0.5, 0.3)], ['sankey-chart-colors', plot(0.02, 0.2), it('radio', 'Summer')]],
  'card-stack': [['card-stack-basic', b('Next card'), b('Previous card')], ['card-stack-photos', b('Next card'), b('Next card')], ['card-stack-review', b('Accept'), b('Decline'), b('Accept')]],
  'comment-thread': [['comment-thread-basic', async (p) => { await b(/Reply Ana/)(p); await p.keyboard.type('Thanks') }, k('Control+Enter'), b(/More Mina/)], ['comment-thread-flat', b('Read more'), b('More comments')]],
  'icon-picker': [['icon-picker-basic', async (p) => p.locator('[data-stage] [aria-haspopup]').first().click(), async (p) => { await p.keyboard.type('tre') }, k('Enter')], ['icon-picker-panel', b('rocket'), async (p) => { await p.locator('[data-stage] input').first().click(); await p.keyboard.type('mo') }]],
  testimonial: [['testimonial-basic', b('Read more')], ['testimonial-glass', async (p) => p.getByRole('link').hover()]],
  'spotlight-card': [['spotlight-card-basic', async (p) => p.locator('[data-spotlight-card]').first().hover()], ['spotlight-card-glass', async (p) => p.locator('[data-spotlight-card]').first().hover(), b('Try it')]],
  'shortcut-recorder': [['shortcut-recorder-basic', async (p) => p.locator('[data-glass-recorder]').click(), k('Control+KeyJ'), k('Control+KeyJ')], ['shortcut-recorder-settings', async (p) => p.locator('[data-glass-recorder]').last().click(), k('Control+KeyK')], ['shortcut-recorder-bare', async (p) => p.locator('[data-glass-recorder]').last().click(), k('KeyM')]],
  'quick-look': [['quick-look-basic', b(/The bay/), k('ArrowRight'), k('ArrowRight'), k('ArrowRight'), k('Escape')], ['quick-look-list', async (p) => p.locator('[data-stage] button').first().click(), k('ArrowRight'), b(/Delete/)]],
  'time-zone-picker': [['time-zone-picker-basic', async (p) => p.locator('[data-stage] input').first().click(), async (p) => p.keyboard.type('+5:30'), k('Enter')], ['time-zone-picker-meeting', async (p) => p.locator('[data-stage] input').last().click(), k('Escape')], ['time-zone-picker-several', async (p) => p.getByRole('combobox').first().click(), async (p) => p.keyboard.type('nyc'), k('Enter')]],
}
module.exports = async ({ open, ok, browser }) => {
  const slug = process.env.D, dark = process.env.THEME === 'dark', pics = []
  for (const [demo, ...steps] of D[slug].filter(([n]) => !process.env.ONLY || process.env.ONLY.split(',').includes(n))) {
    const p = await open('glass-' + demo, dark ? { theme: 'dark', width: 390, height: 780 } : { width: +process.env.W || 700, height: 780 }); p.setDefaultTimeout(8000)
    const shot = async (n) => { await p.waitForTimeout(1600); const f = path.join(__dirname, `.p-d-${slug}-${dark}-${pics.length}.png`); await p.screenshot({ path: f, timeout: 60000 }); pics.push([`${demo} ${n}`, f]) }
    await shot(0); let i = 0
    for (const s of steps) { i++; try { await s(p) } catch (e) { ok(`${demo} step ${i}`, false, e.message.slice(0, 200)) } await shot(i) }
    const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 0) console.log('WIDER', demo, wide); await p.context().close()
  }
  await L.montage(browser, path.join(__dirname, 'gl', `demo-${slug}-${dark ? 'dark' : 'light'}${process.env.ONLY ? '-' + process.env.ONLY.split('-').pop() : ''}.png`), Math.min(pics.length, 6), 320, pics); pics.forEach(([, f]) => fs.rmSync(f, { force: true }))
}
