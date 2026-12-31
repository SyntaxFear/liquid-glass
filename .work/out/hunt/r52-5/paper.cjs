module.exports = async (x) => { if (process.env.ONLY_LAST) return; const { open, ok, settle } = x, { J, heard, keys, finger, look, mid } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 const part = process.env.PART ?? 'abc'
 for (const k of (process.env.MODE ?? 'm').split('')) { const o = { nogl: true, ...MODES[k] }, p = await open('paper/App', o)
  const s = () => p.locator('[data-s]').innerText()
  const say = async (w, ...m) => { const l = await look(p); console.log(k, w, await s(), J({ act: l.act, layers: l.layers, wide: l.wide, st: l.status, lock: l.lock }), J((await heard(p)).slice(-5)), ...m) }
  const shot = (n) => p.screenshot({ path: `${__dirname}/paper-${k}-${n}.png` })
  const press = async (l, ms = 500) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press('Enter') } else await l.click(); await settle(p, ms) }
  const hold = async (l, ms) => { if (k === 'k') { await l.focus(); await p.keyboard.down('Space'); await settle(p, ms); await p.keyboard.up('Space') } else { await l.scrollIntoViewIfNeeded(); const [X, Y] = await mid(l); if (k === 't') { const f = await finger(p); await f.t('touchStart', X, Y); await settle(p, ms); await f.t('touchEnd') } else { await p.mouse.move(X, Y); await p.mouse.down(); await settle(p, ms); await p.mouse.up() } } }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e })
  const nav = async (n, ms = 900) => { if (k === 't') await press(B('Menu'), 700); await press(p.getByRole('link', { name: n }).last(), ms) }
  const prog = () => p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.style?.getPropertyValue('--glass-scroll-progress')).map((e) => [+(+e.style.getPropertyValue('--glass-scroll-progress')).toFixed(3), Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().width)]))
  const grid = () => p.evaluate(() => { const r = [...document.querySelectorAll('[data-story]')].map((e) => { const b = e.getBoundingClientRect(); return [e.dataset.story, Math.round(b.left), Math.round(b.top + scrollY), Math.round(b.bottom + scrollY)] }); let over = 0; for (const a of r) for (const b of r) if (a !== b && a[1] === b[1] && a[2] < b[3] && b[2] < a[3]) over++; return JSON.stringify(r) + ' over ' + over })
  try {
  if (part.includes('a')) {
  await say('start', await grid()); await shot('01'); const st = (i) => p.locator(`[data-story=s${i}]`)
  await press(st(1).getByRole('button', { name: 'More' }), 600); await say('unfold', await grid()); await press(st(0).getByRole('button', { name: 'Put away' }), 700); await say('away', await grid()); await shot('02'); await press(B('Undo'), 700); await say('undone', await grid())
  await press(B('Older stories'), 1200); await say('older', await grid()); await shot('03')
  await press(p.getByRole('link', { name: 'Bread at five', exact: true }), 900); await say('story', J(await prog())); 
  for (const y of [600, 1500, 99999]) { await p.evaluate((y) => window.scrollTo(0, y), y); await settle(p, 300); console.log(k, y, J(await prog())) } await p.evaluate(() => window.scrollTo(0, 500)); await settle(p, 300); await shot('04'); await press(B('Back to the stories'), 900); await say('home', await grid(), J(await prog())) 
  }
  if (part.includes('b')) {
  await nav('Market'); await say('market'); const ch = p.getByRole('slider', { name: /Wheat/ }); const r = await ch.boundingBox()
  if (k === 'k') { await ch.focus(); await keys(p, ['End', 'ArrowLeft', 'PageUp'], 250) } else if (k === 'm') { await p.mouse.move(r.x + 100, r.y + 100); await p.mouse.move(r.x + 300, r.y + 100, { steps: 6 }); await settle(p, 400) } else { await p.touchscreen.tap(r.x + 200, r.y + 100); await settle(p, 400) }
  await say('day', await p.locator('[data-day]').innerText()); await shot('05'); await press(p.getByRole('radio', { name: 'Weeks' }).or(p.getByRole('tab', { name: 'Weeks' })), 1200); await say('weeks', await p.locator('[data-day]').innerText()); await shot('06'); if (k === 'k') { await ch.focus(); await keys(p, ['Home', 'ArrowRight'], 250); await say('week 2') }
  await press(B('The prices'), 1300); await say('csv'); await settle(p, 1800); await say('csv again free')
  await nav('Old issues'); await say('old'); await press(B(/November/, false), 700); await say('months'); await shot('07')
  if (k === 'k') { await keys(p, ['ArrowLeft', 'Enter'], 500) } else await press(p.getByRole('gridcell', { name: /Sep/ }).first().or(p.getByRole('button', { name: /Sep/ })).first(), 700); await settle(p, 700); await say('chosen'); await shot('08')
  await press(B(/6th/, false).first(), 500); await press(B(/13th/, false).first(), 900); await say('two run'); await shot('09'); await settle(p, 1200); await say('one there'); 
  await press(B(/September|October/, false).first(), 600); await press(B('Clear'), 700); await say('cleared'); await shot('10'); await press(B(/Month|Choose/, false).first(), 600); await press(B('This month'), 1200); await say('this month'); await shot('11')
  }
  if (part.includes('c')) {
  await nav('Subscribe'); await say('join'); await shot('12'); await press(B('Terms').nth(1), 900); await say('terms', J(await prog())); const bd = p.getByRole('dialog').locator('p').nth(1); await bd.evaluate((e) => { let q = e; while (q && q.scrollHeight <= q.clientHeight + 1) q = q.parentElement; q.scrollTop = 300 }); await settle(p, 300); await say('scrolled', J(await prog())); await shot('13'); await p.keyboard.press('Escape'); await settle(p, 900)
  await press(p.getByRole('radio', { name: 'Yearly' }).or(p.getByRole('tab', { name: 'Yearly' })), 800); if (k === 'k') { await p.keyboard.press('ArrowRight'); await settle(p, 800) } await say('yearly'); await shot('14')
  await press(B('Choose Paper'), 900); await say('dialog'); await shot('15'); await p.keyboard.press('Escape'); await settle(p, 900); await say('thought better'); await shot('16'); await press(B('Choose Paper'), 900)
  const d = p.getByRole('dialog').first(); await press(d.getByRole('button', { name: 'Pay' }), 700); await say('early'); await shot('17')
  await d.getByLabel(/Street/).fill('Lange Str. 4'); await d.getByLabel(/Postal/).fill('28195'); await d.getByLabel(/City/).fill('Bremen'); await press(d.getByRole('button', { name: 'Pay' }), 700); await say('no month'); await shot('18')
  await press(d.getByRole('button', { name: /From/ }), 800); await say('month pane'); await shot('19'); if (k === 'k') await keys(p, ['ArrowRight', 'Enter'], 400); else await press(p.getByRole('button', { name: /^Feb/ }).or(p.getByRole('gridcell', { name: /Feb/ })).first(), 700); await say('feb')
  await press(d.getByRole('button', { name: 'Pay' }), 900); await say('pending'); await shot('20'); await settle(p, 1100); await say('error'); await shot('21'); await press(B('Try again'), 800); await say('plans again'); await shot('22')
  await press(B('Choose Paper'), 900); await press(d.getByRole('button', { name: /From/ }), 800); if (k === 'k') await keys(p, ['Enter'], 400); else await press(p.getByRole('button', { name: /^Mar/ }).or(p.getByRole('gridcell', { name: /Mar/ })).first(), 700); await press(d.getByRole('button', { name: 'Pay' }), 2300); await say('done'); await shot('23')
  await press(B('Back to the plans'), 800); await say('has it'); await shot('24'); await press(p.getByRole('radio', { name: 'Monthly' }).or(p.getByRole('tab', { name: 'Monthly' })), 800); if (k === 'k') { await p.keyboard.press('ArrowLeft'); await settle(p, 800) } await say('monthly'); await shot('25'); await hold(B(/Hold to end/, false), 1500); await settle(p, 1000); await say('ended'); await press(B('Night'), 500); await shot('26')
  }
  } catch (e) { console.log('STOP', e.message.slice(0, 700)); await say('at'); await shot('stop') }
  await p.done() }
}
