module.exports = async (x) => { if (process.env.ONLY_LAST) return; const { open, ok, settle } = x, { J, heard, keys, finger, look, mid } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) { const o = { nogl: true, ...MODES[k] }, p = await open('parcel/App', o)
  const s = () => p.locator('[data-s]').innerText()
  const say = async (w) => console.log(k, w, await s(), J(await look(p)), J((await heard(p)).slice(-6)))
  const shot = (n) => p.screenshot({ path: `${__dirname}/parcel-${k}-${n}.png` })
  const press = async (l, ms = 500) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press('Enter') } else await l.click(); await settle(p, ms) }
  const hold = async (l, ms) => { if (k === 'k') { await l.focus(); await p.keyboard.down('Space'); await settle(p, ms); await p.keyboard.up('Space') } else { await l.scrollIntoViewIfNeeded(); const [X, Y] = await mid(l); if (k === 't') { const f = await finger(p); await f.t('touchStart', X, Y); await settle(p, ms); await f.t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await settle(p, ms); await p.mouse.up() } } }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e }), F = (n) => p.getByLabel(n, { exact: false })
  try {
  await say('start'); await shot('01'); await press(B(/start/i, false).first(), 900); await say('camera'); await p.evaluate(() => { window.cam = 'WR1001' }); await settle(p, 1600); await say('scanned'); await shot('02')
  // read the diagram
  if (k === 'k') { await p.getByRole('slider', { name: 'Where it is' }).focus(); await keys(p, ['ArrowDown', 'ArrowDown', 'Escape', 'Home'], 250) } else { { const l = p.locator('text="Locker"').first(); await l.scrollIntoViewIfNeeded(); const [X, Y] = await mid(l); if (k === 't') await p.touchscreen.tap(X, Y); else await p.mouse.click(X, Y); await settle(p, 500) } } await say('step'); await shot('03')
  await p.evaluate(() => { window.cam = null }); 
  await press(B('Label', false).first(), 500); await say('label runs'); await press(B('Stop the download'), 400); await say('label stopped'); await press(B('Label', false).first(), 1800); await say('label there')
  await hold(B('Hold to send back', false), 500); await settle(p, 500); await say('let go early'); await hold(B('Hold to send back', false), 1500); await settle(p, 900); await say('refused'); await shot('04'); await hold(p.getByRole('button', { name: /van did not|Hold to send/ }), 1500); await settle(p, 900); await say('back'); await shot('05')
  await press(B('Undo'), 600); await say('undone')
  // redirect
  await press(B('Send elsewhere'), 900); await say('sheet'); await shot('06'); await p.getByRole('combobox', { name: /Country/ }).click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type('united king', { delay: 30 }); await settle(p, 500); await shot('07'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 600); await say('country'); 
  const st = p.getByRole('combobox', { name: /Street|Address/ }).first(); await st.fill(''); await press(p.getByRole('dialog').getByRole('button', { name: 'Send there' }), 700); await say('too early'); await shot('08')
  await st.click(); await p.keyboard.type('quay', { delay: 30 }); await settle(p, 1000); await shot('09'); await press2(p.getByRole('option').nth(1)); await settle(p, 1100); await say('filled'); await shot('10')
  async function press2(l) { if (k === 'k') { await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') } else if (k === 't') await l.tap(); else await l.click() }
  const z = p.getByRole('combobox', { name: /time zone/i }); await z.scrollIntoViewIfNeeded(); await z.click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type('edinburgh', { delay: 30 }); await settle(p, 500); await shot('11'); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type('london', { delay: 30 }); await settle(p, 500); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 500); await say('zone')
  await press(B('Send there'), 1000); await say('refused code'); await shot('12'); await F('Postcode').first().fill('EH6 7AA'); await press(B('Send there'), 900); await say('pending'); await shot('13'); await settle(p, 1100); await say('done'); await shot('14'); await press(p.getByRole('dialog').getByRole('button', { name: 'Done' }), 900); await say('shut'); await shot('15')
  // bell
  await press(B(/^Notifications/, false).first(), 900); await say('bell'); await shot('16'); await press(B(/clear.*vans/i, false), 700); await say('vans cleared'); await p.keyboard.press('Escape'); await settle(p, 700); await say('bell shut')
  await press(B('Night'), 500); await shot('17')
  const nav = async (n) => { if (k === 't') { await press(B('Menu'), 700) } await press(p.getByRole('link', { name: n }).last(), 900) }
  await nav('All parcels'); await say('all'); await shot('18'); await press(B('WR1002'), 700); await say('other'); await shot('19'); await nav('All parcels'); await nav('Counter'); await say('back at counter')
  await p.getByRole('textbox').first().fill('nope'); await p.keyboard.press('Enter'); await settle(p, 1200); await say('unknown'); await shot('20'); await p.getByRole('textbox').first().fill('wr1002'); await p.keyboard.press('Enter'); await settle(p, 1200); await say('typed'); await shot('21')
  } catch (e) { console.log('STOP', e.message.slice(0, 700)); await say('at'); await shot('stop') }
  await p.done() }
}
