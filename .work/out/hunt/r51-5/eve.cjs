module.exports = async (x) => { const { open, ok, settle } = x, { J, heard, keys, finger, look } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) { const o = { nogl: true, ...MODES[k] }, p = await open('eve/App', o)
  const s = async () => JSON.parse(await p.locator('[data-s]').innerText()), say = async (w) => console.log(k, w, J(await s()), J(await look(p)), J((await heard(p)).filter((h) => h[0] !== 'angle' || true).slice(-6)))
  const shot = (n) => p.screenshot({ path: `${__dirname}/eve-${k}-${n}.png` })
  const press = async (l, ms = 500) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press('Enter') } else await l.click(); await settle(p, ms) }
  const nav = async (n) => { if (k === 't') { await press(p.getByRole('button', { name: 'Menu' }), 800); await press(p.getByRole('dialog').getByRole('link', { name: n }), 900) } else await press(p.getByRole('link', { name: n, exact: true }).first(), 700) }
  const time = (t) => p.getByRole('option', { name: t }), day = (d) => p.getByRole('gridcell', { name: d }).or(p.getByRole('button', { name: d })).first()
  const seat = (i) => p.locator(`[data-seat=${i}]`)
  try {
  await settle(p, 600); await say('start'); await shot('1play')
  await press(p.getByRole('button', { name: 'Stop turning' }), 300); await say('stopped'); 
  await p.getByRole('slider', { name: 'Turn' }).focus(); await keys(p, ['ArrowRight', 'ArrowRight', 'Home'], 300); await say('turned')
  await press(p.getByRole('combobox').or(p.getByRole('button', { name: /Play/ })).first(), 900); await say('select open'); if (k === 't') await p.getByRole('option', { name: 'Ash and Oak' }).tap(); else { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') } await settle(p, 900); await say('Ash'); console.log('photo', await p.locator('img').first().getAttribute('src').then((s) => s.slice(60, 170)))
  await press(p.getByRole('link', { name: 'Choose an evening' }), 700); await say('book'); await shot('2book')
  console.log('times', J(await p.getByRole('option').allInnerTexts()), J(await p.locator('td button:not([aria-disabled=true]):not([disabled]), [role=gridcell]:not([aria-disabled=true])').allInnerTexts()))
  await press(time(/5:00/), 700); await say('17:00'); await press(seat('A1'), 200); await press(seat('E8'), 200); await press(seat('C1'), 200); await say('seats'); await shot('3seats')
  if (k === 'k') { await p.getByRole('radio', { name: 'Ash and Oak' }).focus(); await keys(p, ['ArrowLeft'], 900) } else await press(p.getByRole('radio', { name: 'Tides' }).or(p.getByText('Tides', { exact: true })).last(), 900); await say('other play'); console.log('times', J(await p.getByRole('option').allInnerTexts())); await shot('4other')
  await press(p.getByRole('button', { name: 'Next' }), 200); await say('Feb loading'); await shot('5loading'); await settle(p, 700); await say('Feb'); console.log('times', J(await p.getByRole('option').allInnerTexts()));
  await press(time(/7:30/).first(), 700); await say('19:30'); await press(p.getByRole('button', { name: 'Previous' }), 700); await say('back to Jan'); console.log(J(await p.getByRole('option').allInnerTexts())); await press(time(/9:00/).first(), 700); await say('21:00'); console.log('A1 taken', await seat('A1').getAttribute('aria-disabled'), await seat('A1').getAttribute('aria-label'))
  for (const i of ['C1', 'C2', 'C3', 'C4']) await press(seat(i), 200); await say('4 of 3'); await press(p.getByRole('button', { name: 'Lights' }), 500); await shot('6dark')
  await nav('Foyer'); await say('asks'); await press(p.getByRole('button', { name: 'Stay' }), 700); await say('stayed')
  await press(p.getByRole('button', { name: /Pay for/ }), 900); await press(p.getByRole('button', { name: 'Pay', exact: true }), 500); await say('sent empty'); await shot('7pay')
  await p.keyboard.type('Nino'); await press(p.getByRole('button', { name: 'Pay', exact: true }), 1100); await say('refused'); await shot('8refused'); 
  await keys(p, ['Escape'], 800); await say('shut'); await press(seat('E1'), 200); await say('another'); await press(p.getByRole('button', { name: /Pay for/ }), 900); await p.getByRole('textbox').fill('Nino'); await press(p.getByRole('button', { name: 'Pay', exact: true }), 1400); await say('paid'); await shot('9foyer')
  const poll = (n) => p.getByRole('radio', { name: n }); await press(poll(/Ash/), 150); await say('voted'); await settle(p, 700); await say('refused vote'); if (k === 'k') { await poll(/Tides/).focus(); await p.keyboard.press(' ') } else await press(poll(/Tides/), 0); await settle(p, 800); await say('vote 2'); await shot('91new')
  await press(p.getByRole('button', { name: /new/i }).first(), 700); await say('brought'); await press(p.getByRole('button', { name: /more|older/i }).last(), 1000); await say('older'); await shot('92feed')
  await press(p.getByRole('button', { name: 'Book again' }), 800); await say('again'); await shot('93again'); await nav('The play'); await say('home'); await shot('94home')
  } catch (e) { console.log('STOP', e.message.slice(0, 500)); await say('at'); await shot('stop') }
  await p.done() }
}
