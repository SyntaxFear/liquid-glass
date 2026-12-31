module.exports = async (x) => { const { open, ok, settle } = x, { J, heard, keys, finger, look } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) { const o = { nogl: true, ...MODES[k] }, p = await open('stu/App', o)
  const s = async () => await p.locator('[data-s]').innerText(), gauge = () => p.getByRole('meter').getAttribute('aria-valuetext').catch(() => '-')
  const say = async (w) => console.log(k, w, await s(), (await p.getByRole('meter').count()) ? await gauge() : 'no meter', J(await look(p)), J((await heard(p)).slice(-5)))
  const shot = (n) => p.screenshot({ path: `${__dirname}/stu-${k}-${n}.png` })
  const press = async (l, ms = 500) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press('Enter') } else await l.click(); await settle(p, ms) }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e })
  const tab = async (n, ms = 1000) => { const t = p.getByRole('tab', { name: n }); if (k === 'k') { await p.locator('[role=tab][aria-selected=true]').focus(); await p.keyboard.press('Home'); await settle(p, 400); for (let i = 0; i < 6 && !n.test(await p.evaluate(() => document.activeElement.textContent + document.activeElement.ariaLabel)); i++) { await p.keyboard.press('ArrowRight'); await settle(p, 250) } await settle(p, ms) } else await press(t, ms) }
  const drag = async (l, fx, fy, tx, ty) => { const r = await l.boundingBox(); const a = [r.x + r.width * fx, r.y + r.height * fy], b = [r.x + r.width * tx, r.y + r.height * ty]; if (k === 't') await (await finger(p)).drag(a[0], a[1], b[0] - a[0], b[1] - a[1]); else { await p.mouse.move(...a); await p.mouse.down(); for (let i = 1; i < 9; i++) await p.mouse.move(a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8); await p.mouse.up(); await p.mouse.move(5, 400) } await settle(p, 400) }
  try {
  await say('start'); await shot('01'); await tab(/Pier/); await say('pier')
  const eq = p.getByRole('group', { name: 'Equalizer' }), pad = p.getByRole('group', { name: 'Space' })
  if (k === 'k') { await eq.getByRole('slider').first().focus(); await keys(p, ['ArrowUp', 'ArrowUp', 'ArrowRight', 'ArrowDown'], 100); await pad.getByRole('slider').first().focus(); await keys(p, ['PageUp', 'ArrowRight'], 100) } else { await drag(eq, 0.1, 0.4, 0.1, 0.15); await say('eq moved'); await drag(pad, 0.5, 0.6, 0.8, 0.2) }
  await settle(p, 300); await say('loud'); await shot('02'); await tab(/Gulls/); await say('gulls'); await tab(/Pier/); await say('pier again')
  await press(B('Save'), 1000); await say('not saved'); await press(B('Again'), 1000); await say('saved'); 
  await press(p.getByRole('combobox', { name: 'Preset' }), 800); await press(p.getByRole('option', { name: 'voice' }), 800); await say('preset voice'); await shot('03')
  await press(B('Mixer', false), 900); await say('sheet'); await shot('04'); const mx = p.getByRole('dialog').getByRole('group', { name: 'Mixer' }); await mx.getByRole('slider').nth(1).focus(); await keys(p, ['ArrowUp', 'ArrowUp'], 100); await press(p.getByRole('switch'), 300); await say('mixer moved'); await press(B('Done'), 900); await say('sheet shut')
  await press(B('Add to the song'), 700); await say('ring'); await shot('05'); await press(p.getByRole('menuitem', { name: 'Bass' }), 700); await say('bass')
  await press(B('Call the band', false), 1200); await say('rings'); await shot('06'); await press(B('Answer'), 1200); await say('on'); await shot('07'); await press(B(/microphone|mute/i, false).first(), 300); await say('unmuted'); await press(B('Leave'), 900); await say('left')
  await press(B('Pictures', false), 1000); await say('did not start')
  const closePier = async () => {if (k === 'k') { await tab(/Pier/); await keys(p, ['Delete'], 700) } else if (k === 'm') { await p.getByRole('tab', { name: /Pier/ }).hover(); await p.mouse.click(...(await p.getByRole('tab', { name: /Pier/ }).evaluate((e) => { const r = (e.closest('[data-sortable-item]') ?? e.parentElement).getBoundingClientRect(); return [r.right - 16, r.top + r.height / 2] }))); await settle(p, 700) } else { const [X, Y] = await p.getByRole('tab', { name: /Pier/ }).evaluate((e) => { const r = e.parentElement.getBoundingClientRect(); return [r.right - 16, r.top + r.height / 2] }); await p.touchscreen.tap(X, Y); await settle(p, 700) } }; await closePier()
  await say('asks'); await shot('08'); await press(B('Cancel'), 700); await say('kept')
  if (k === 'k') await keys(p, ['Delete'], 700); else await closePier(); await say('asks 2'); if (await p.getByRole('alertdialog').count()) { await press(p.getByRole('alertdialog').getByRole('button', { name: 'Close' }), 900); await say('closed') }
  await press(p.getByRole('button', { name: /^Workspace/ }), 700); await shot('09'); await press(p.getByRole('menuitemradio', { name: /Old Label/ }), 200); await say('changing'); await settle(p, 900); await say('refused')
  await press(p.getByRole('button', { name: /^Workspace/ }), 700); await press(p.getByRole('menuitemradio', { name: /Solo/ }), 1200); await say('solo'); await shot('10')
  await press(p.getByRole('button', { name: /^Workspace/ }), 700); await press(p.getByRole('menuitemradio', { name: /Harbour/ }), 1200); await say('harbour again')
  await press(B('Close all', false), 700); await say('all gone'); await shot('11'); await press(B('New song'), 700); await say('new'); await press(B('Night'), 700); await shot('12'); await press(p.getByRole('button', { name: /New tab|Add|Open/i }).first(), 700).catch(() => {}); await say('two'); await shot('12b')
  await tab(/Song 1/); if (k !== 't') { await p.getByRole('tab', { name: /Song 1/ }).focus(); await keys(p, ['Shift+ArrowRight'], 500); await say('moved'); await keys(p, ['Delete'], 800); await say('deleted'); await keys(p, ['Delete'], 800); await say('last gone'); await shot('13') }
  } catch (e) { console.log('STOP', e.message.slice(0, 500)); await say('at'); await shot('stop') }
  await p.done() }
}
