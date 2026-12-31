module.exports = async (x) => { if (process.env.ONLY_LAST) return; const { open, ok, settle } = x, { J, heard, keys, finger, look, mid } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) { const o = { nogl: true, ...MODES[k] }, p = await open('grain/App', o)
  const s = () => p.locator('[data-s]').innerText()
  const say = async (w, ...m) => { const l = await look(p); console.log(k, w, await s(), J({ act: l.act, layers: l.layers, wide: l.wide, st: l.status }), J((await heard(p)).slice(-5)), ...m) }
  const shot = (n) => p.screenshot({ path: `${__dirname}/grain-${k}-${n}.png` })
  const press = async (l, ms = 500) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press('Enter') } else await l.click(); await settle(p, ms) }
  const hold = async (l, ms) => { if (k === 'k') { await l.focus(); await p.keyboard.down('Space'); await settle(p, ms); await p.keyboard.up('Space') } else { await l.scrollIntoViewIfNeeded(); const [X, Y] = await mid(l); if (k === 't') { const f = await finger(p); await f.t('touchStart', X, Y); await settle(p, ms); await f.t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await settle(p, ms); await p.mouse.up() } } }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e }), T = (n) => p.getByRole('tab', { name: n })
  const tab = async (n) => { if (k === 'k') { await p.locator('[role=tab][aria-selected=true]').focus(); await p.keyboard.press('Home'); for (let i = 0; i < 3 && !(await p.evaluate(() => document.activeElement.textContent)).includes(n); i++) { await p.keyboard.press('ArrowRight'); await settle(p, 150) } await settle(p, 700) } else await press(T(n), 800) }
  const lens = () => p.evaluate(() => document.querySelector('[data-at]').innerText)
  try {
  await say('start'); await shot('01'); const ch = p.getByRole('slider', { name: /by day/ }); const r = await ch.boundingBox()
  if (k === 'k') { await ch.focus(); await keys(p, ['End', 'ArrowLeft'], 200) } else if (k === 'm') { await p.mouse.move(r.x + 300, r.y + 100); await p.mouse.move(r.x + 500, r.y + 120, { steps: 5 }) } else await p.touchscreen.tap(r.x + 150, r.y + 100)
  await settle(p, 1500); await say('read while it ticks', await lens()); await shot('02')
  await press(p.getByRole('combobox', { name: 'Grain' }), 700); await press(p.getByRole('option', { name: 'Maize' }), 1500); await say('maize', await lens()); await shot('03')
  await press(B(/^From/, false), 700); await say('from'); await press(B('Previous').first(), 300).catch(() => {}); await press(p.getByRole('gridcell', { name: /^Jan/ }).first(), 1200); await say('year', await lens()); await shot('04'); await press(B(/^To/, false), 700); await shot('05'); await press(p.getByRole('gridcell', { name: /^Mar/ }).first(), 1200); await say('spring'); await shot('06')
  const z = p.getByRole('combobox', { name: 'Clock' }); await (k === 't' ? z.tap() : z.click()); await settle(p, 700); await shot('07'); await say('zones'); if (k === 'k') await keys(p, ['ArrowDown', 'ArrowDown', 'Enter'], 200); else await press(p.getByRole('option', { name: /Chicago/ }).first(), 500); await say('zone', await p.locator('[data-clock]').innerText())
  await hold(B(/Hold to sell/, false), 1500); await settle(p, 700); await say('not sold'); await hold(B(/Hold to sell|Not sold/, false), 1500); await settle(p, 600); await say('one sold'); await settle(p, 1100); await say('free again'); await shot('08')
  await press(B('As a table'), 700); await tab('News'); await say('news'); await shot('09'); await settle(p, 1200); await tab('Prices'); await say('back'); await shot('10')
  await press(B('Sell all'), 800); await say('ask'); await shot('11'); await hold(p.getByRole('dialog').getByRole('button', { name: /Hold/ }), 1100); await settle(p, 300); await say('selling'); await shot('12'); await settle(p, 1100); await say('only one'); await shot('13'); await press(p.getByRole('dialog').getByRole('button', { name: 'Close' }), 900); await say('shut')
  await tab('Rules'); await say('rules'); await p.evaluate(() => window.scrollTo(0, 700)); await settle(p, 400); await shot('14'); await press(B(/^Notifications/, false).first(), 900); await say('bell'); await shot('15'); if (k === 'k') { await p.keyboard.press('Escape'); await settle(p, 600) } else { const [x0, y0] = k === 't' ? [30, 700] : [100, 600]; k === 't' ? await p.touchscreen.tap(x0, y0) : await p.mouse.click(x0, y0); await settle(p, 700) } await say('bell shut'); await press(B('Night'), 700); await say('night'); await shot('16'); await p.evaluate(() => window.scrollTo(0, 0)); await settle(p, 400); await tab('Prices'); await settle(p, 800); await shot('17')
  } catch (e) { console.log('STOP', e.message.slice(0, 700)); await say('at'); await shot('stop') }
  await p.done() }
}
