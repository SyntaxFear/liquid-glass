// the common hands of an app's walk: m mouse, k keys, t finger
module.exports = async (x, name, walk) => { const { open, ok, settle } = x, lib = require('./lib.cjs')(x), { J, heard, keys, finger, look, mid } = lib
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 }, g: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) { const p = await open(`${name}/App`, { nogl: k !== 'g', ...MODES[k], theme: process.env.THEME ?? 'light' })
  const say = async (w, ...m) => { const l = await look(p); console.log(k, w, await p.locator('[data-s]').innerText(), J({ act: l.act, layers: l.layers, wide: l.wide, st: l.status }), J((await heard(p)).slice(-6)), ...m) }
  const shot = (n) => p.screenshot({ path: `${__dirname}/${name}-${k}-${n}.png` })
  const press = async (l, ms = 500) => { l = l.first(); if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press(['checkbox', 'radio'].includes(await l.getAttribute('role')) ? 'Space' : 'Enter') } else await l.click(); await settle(p, ms) }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e })
  const tab = async (n) => { if (k === 'k') { await p.locator('[role=tab][aria-selected=true]').first().focus(); await p.keyboard.press('Home'); for (let i = 0; i < 5 && !(await p.evaluate(() => document.activeElement.textContent)).includes(n); i++) { await p.keyboard.press('ArrowRight'); await settle(p, 150) } await settle(p, 700) } else await press(p.getByRole('tab', { name: n }), 800) }
  try { await walk({ ...x, ...lib, p, k, say, shot, press, B, tab }) } catch (e) { console.log('STOP', e.message.slice(0, 700)); await say('at').catch(() => {}); await shot('stop') }
  await p.done() } }
