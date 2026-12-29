// real glass, each demo with its main step: light desktop and dark phone
const D = __dirname, W = (process.env.ONLY || '').split(',')
const btn = (n) => async (p) => p.getByRole('button', { name: n }).first().click()
const STEPS = {
  'glass-quick-look-basic': async (p) => { await btn(/bay/)(p) }, 'glass-quick-look-list': btn(/Costs/),
  'glass-gradient-picker-basic': async (p) => p.locator('button').first().click(), 'glass-gradient-picker-panel': null,
  'glass-seat-picker-tiers': null, 'glass-seat-picker-plane': null, 'glass-masonry-grid-pictures': btn('Show more'), 'glass-masonry-grid-basic': null,
  'glass-lock-screen-basic': null, 'glass-lock-screen-code': btn('Lock the page'), 'glass-cascader-basic': async (p) => p.locator('button').first().click(), 'glass-cascader-folders': async (p) => p.locator('button').first().click(),
  'glass-battery-basic': btn('Plug in'), 'glass-battery-devices': null, 'glass-back-to-top-basic': null, 'glass-back-to-top-progress': null, 'glass-hotspot-basic': btn('Hull'), 'glass-hotspot-list': btn(/Books/),
  'glass-address-input-basic': null, 'glass-address-input-regions': null, 'glass-address-input-form': null, 'glass-share-sheet-basic': btn('Share'), 'glass-share-sheet-sending': async (p) => p.locator('button').first().click(),
  'glass-app-switcher-basic': btn('Apps'), 'glass-app-switcher-navbar': btn('Apps'), 'glass-virtual-list-basic': btn('Last'), 'glass-virtual-list-more': null, 'glass-control-center-basic': null, 'glass-control-center-popover': async (p) => p.locator('button').first().click(),
}
module.exports = async ({ open, ok }) => { for (const k in STEPS) if (W.some((w) => k.includes(w))) for (const o of [{}, { theme: 'dark', width: 390, height: 844, phone: true }]) try { const p = await open(k, o); if (STEPS[k]) { await STEPS[k](p); } await p.waitForTimeout(1800); await p.screenshot({ path: `${D}/t-${k.slice(6)}-${o.phone ? 'm' : 'd'}.png` }); console.log('seen', k); await (p.done ? p.done() : p.context().close()) } catch (e) { ok(k, false, e.message.slice(0, 200)) } }
