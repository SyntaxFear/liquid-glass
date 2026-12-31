module.exports = async (x) => { const { open, ok, settle } = x, { J, heard, keys, finger, look } = require('./lib.cjs')(x)
 const MODES = { m: { width: 1280, height: 900 }, t: { width: 390, height: 844, touch: true }, k: { width: 1280, height: 900 } }
 for (const k of (process.env.MODE ?? 'm').split('')) for (const S of (process.env.ONLY ?? 'Clinic,Desk').split(',')) { const o = { nogl: true, ...MODES[k] }, p = await open('last/' + S, o)
  const s = async () => S === 'Desk' ? await p.locator('[data-s]').innerText() : J(await p.evaluate(() => [...new FormData(document.querySelector('form'))].map(([a, b]) => a + '=' + b).join('&')))
  const say = async (w, extra = '') => console.log(k, w, await s(), J(await look(p)), J((await heard(p)).slice(-5)), extra)
  const shot = (n) => p.screenshot({ path: `${__dirname}/last-${k}-${S}${n}.png`, fullPage: S === 'Clinic' })
  const press = async (l, ms = 600) => { if (k === 't') await l.tap(); else if (k === 'k') { await l.focus(); await p.keyboard.press(/radio|checkbox/.test(await l.getAttribute('role') ?? '') ? ' ' : 'Enter') } else await l.click(); await settle(p, ms) }
  const B = (n, e = true) => p.getByRole('button', { name: n, exact: e })
  const errs = async () => J(await p.locator('[data-slot=field][data-invalid]').evaluateAll((e) => e.map((x) => x.innerText.replace(/\s+/g, ' ').slice(-60))))
  try { if (S === 'Clinic') {
   await say('start'); await press(B('Send'), 700); await say('early', await errs()); await shot(1)
   await p.getByRole('textbox', { name: 'Name' }).fill('Nino'); await press(B('Send'), 700); await say('no slot', await errs()); await press(p.getByRole('option', { name: /9:30/ }), 300); await press(B('Send'), 700); await say('no vote', await errs()); await press(p.getByRole('radio', { name: 'No' }), 400)
   await press(p.locator('[data-seat=A1]'), 200); await press(p.locator('[data-seat=A3]'), 200); await p.getByRole('group', { name: 'Hearing' }).getByRole('slider').first().focus(); await keys(p, ['PageUp', 'ArrowUp'], 100); await p.getByRole('group', { name: 'Pain' }).getByRole('slider').first().focus(); await keys(p, ['ArrowRight', 'ArrowUp'], 100); await say('filled', await p.getByRole('meter').getAttribute('aria-valuetext'))
   await press(B('Send'), 1200); await say('refused', await errs()); await shot(2)
   await p.getByRole('textbox', { name: 'Name' }).fill('Nino Kal'); await press(p.getByRole('option', { name: /2:00/ }), 400); await say('put right', await errs()); await press(p.getByRole('button', { name: /Send/ }), 1200); await say('sent', await errs()); await shot(3); await press(B('Start again'), 700); await say('reset', await errs() + await p.getByRole('meter').getAttribute('aria-valuetext')); await shot(4)
  } else {
   await say('empty'); await shot(0); await settle(p, 900); await say('came'); const tb = (n) => p.getByRole('toolbar', { name: 'Apps' }).getByRole('button', { name: n })
   await press(tb(/^Mail/), 200); await say('starting'); await settle(p, 900); await say('mail'); await shot(1); await press(tb(/^Look/), 700); await say('look'); await press(p.getByRole('tab', { name: 'Sound' }), 600); await press(B('Ten bands'), 700); await say('ten', String(await p.getByRole('group', { name: 'Bands' }).getByRole('slider').count())); await shot(2)
   await p.getByRole('group', { name: 'Bands' }).getByRole('slider').nth(8).focus(); await keys(p, ['ArrowUp'], 200); await press(p.getByRole('tab', { name: 'Look' }), 600); await p.getByRole('slider', { name: 'Turn' }).focus(); await keys(p, ['ArrowRight', 'ArrowRight'], 300); await press(p.getByRole('tab', { name: 'Sound' }), 600); await press(B('Six bands'), 700); await say('six', String(await p.getByRole('group', { name: 'Bands' }).getByRole('slider').count())); await shot(3)
   await press(B('Arrange'), 600); await say('ring'); await press(p.getByRole('menuitem', { name: /Days/ }), 800); await say('days gone'); await press(B('Undo'), 700); await say('back'); await press(B('Arrange'), 600); await press(p.getByRole('menuitem', { name: /round/ }), 800); await say('turned round'); await shot(4)
   if (k !== 't') { await p.getByRole('toolbar', { name: 'Apps' }).getByRole('button').first().focus(); await keys(p, ['End', 'ArrowLeft'], 400); await say('dock keys'); await shot(5) }
   await press(B('Arrange'), 600); await press(tb(/^Look/), 800); await say('dock while ring is out'); await shot(6); if (await p.getByRole('menuitem').count()) { await keys(p, ['Escape'], 600); await say('esc') } await press(B('Dark'), 700); await press(tb(/^Tidy/), 900); await say('tidy'); await press(tb(/^Mail/), 1100); await say('mail 2'); await shot(7)
   await press(p.getByRole('button', { name: /^Workspace/ }), 600); await press(p.getByRole('menuitemradio', { name: /Home/ }), 200); await say('to home'); await press(p.getByRole('button', { name: /^Workspace/ }), 500); const c = p.getByRole('menuitemradio', { name: /Club/ }); if (await c.count()) { await press(c, 700); await say('to club meanwhile') } await settle(p, 1300); await say('end'); await shot(8)
  } } catch (e) { console.log('STOP', e.message.slice(0, 500)); await say('at'); await shot('stop') }
  await p.done() }
}
