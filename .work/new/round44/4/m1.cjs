const { J, slow, touch } = require('./lib.js')
const near = (a, b, d = 0.002, z = 0.02) => Math.abs(a.lat - b.lat) < d && Math.abs(a.lng - b.lng) < d && Math.abs(a.zoom - b.zoom) < z
module.exports = async ({ open, ok, settle }) => { for (const s of (process.env.ONLY ?? 'Now,Raf,Transition,Deferred,Late').split(',')) { const p = await open('m/' + s, { nogl: true }); await slow(p, 4)
  const v = () => p.evaluate(() => window.view), last = () => p.evaluate(() => window.last); const rest = async () => { let w = ''; for (let i = 0; i < 20; i++) { await settle(p, 300); const n = J(await last()); if (n === w && i > 1) break; w = n } }
  const Z = (n) => p.getByRole('button', { name: n, exact: true }); const b = await p.locator('[data-glass-map]').boundingBox(); const [cx, cy] = [b.x + b.width / 2, b.y + b.height / 2]
  const same = async (n, more = true, w = '') => { await rest(); const [a, l] = [await v(), await last()]; ok(`${s}: ${n}`, near(a, l, 1e-6, 1e-6) && (typeof more === 'function' ? more(a) : more), J([a, l]) + w) }
  for (let i = 0; i < 3; i++) { await Z('Zoom in').click(); await settle(p, 60) } await same('three quick +', (a) => a.zoom === 16)
  await Z('Zoom out').click(); await settle(p, 120); await Z('Zoom in').click(); await settle(p, 80); await Z('Zoom out').click(); await same('-, +, -', (a) => a.zoom === 15)
  await p.locator('#home').click(); await settle(p, 1500); ok(`${s}: home`, near(await v(), { lat: 41.71, lng: 44.79, zoom: 13 }))
  const drag = async (dx, dy, n = 6) => { await p.mouse.move(cx, cy); await p.mouse.down(); for (let i = 1; i <= n; i++) { await p.mouse.move(cx + (dx * i) / n, cy + (dy * i) / n); await settle(p, 12) } await p.mouse.up() }
  await drag(-120, 0); await same('thrown', (a) => a.lng > 44.795)
  await drag(-120, 0); await settle(p, 60); await drag(100, 20); await settle(p, 40); await drag(-60, -40); await same('thrown three times')
  await p.locator('#home').click(); await settle(p, 200); await drag(-80, 0); await same('caught on its way home')
  await drag(-160, 0, 3); await settle(p, 50); await p.locator('#home').click(); await settle(p, 1800); ok(`${s}: home while it was thrown`, near(await v(), { lat: 41.71, lng: 44.79, zoom: 13 }), J([await v(), await last()]))
  await p.mouse.move(cx + 50, cy); for (let i = 0; i < 8; i++) { await p.mouse.wheel(0, -60); await settle(p, 30) } await same('wheel', (a) => a.zoom > 13.2)
  await p.locator('[role=application]').focus(); for (let i = 0; i < 6; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 35) } await p.keyboard.press('+'); await settle(p, 40); await p.keyboard.press('+'); await same('keys')
  await p.locator('#home').click(); await settle(p, 1500); await p.locator('[data-mark=old]').click({ force: true }); await settle(p, 120); await p.locator('[data-mark=park]').click({ force: true }); await settle(p, 900); ok(`${s}: second place chosen`, await p.evaluate(() => window.sel === undefined || window.sel === 'park'), J(await p.evaluate(() => window.sel))); const c = await p.locator('[data-glass-map]').innerText(); ok(`${s}: card says it`, !/Open until/.test(c), J(c.slice(0, 200)))
  await p.done() } }
