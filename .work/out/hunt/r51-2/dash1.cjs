const { focus, pic, show, wide } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
 for (const o of process.env.TOUCH ? [{ width: 390, height: 844, touch: true }] : [{ width: 1280, height: 800 }]) {
  let p = await open('dash/Dash', { nogl: true, ...o, wait: 1600 }); console.log('=====', o.width)
  const b = (n) => p.getByRole('button', typeof n === 'string' ? { name: n, exact: true } : { name: n }), act = (l) => o.touch ? l.tap() : l.click(), one = (s) => s.replace(/\s+/g, ' ').slice(0, 260)
  const say = async (n) => { console.log(n, '| focus', await focus(p), '|', J(await show(p))); const d = await wide(p); if (d > 0) ok('width ' + n, false, String(d)) }
  const go = async (n) => { if (o.touch) { await act(b(/sidebar|menu/i)); await settle(p, 700) } await act(p.getByRole('link', { name: n })); await settle(p, 800) }
  const fun = p.getByRole('slider', { name: 'From a visit to a booking' }), heat = p.getByRole('slider', { name: 'Guests by the hour' })
  const on = async (l, fx, fy) => { await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox(); const x = r.x + r.width * fx, y = r.y + r.height * fy; if (o.touch) await p.touchscreen.tap(x, y); else await p.mouse.move(x, y, { steps: 4 }); await settle(p, 700) }
  await pic(p, 'd0' + o.width); await say('start')
  await on(fun, 0.5, 0.62); console.log('fun', await fun.getAttribute('aria-valuetext'), await b('Who left here').isEnabled()); await pic(p, 'd1' + o.width); await act(b('Who left here')); await settle(p, 900); await say('side'); await pic(p, 'd2' + o.width)
  await act(b('Write to them')); await p.keyboard.press('Escape'); await settle(p, 700); await say('back')
  await on(heat, 0.4, 0.4); console.log('heat', await heat.getAttribute('aria-valuetext'), await p.locator('[data-note]').innerText()); await pic(p, 'd3' + o.width)
  await act(b(/^Houses/)); await settle(p, 900); await say('houses'); await pic(p, 'd4' + o.width); const dlg = p.getByRole('dialog'), opt = (n) => dlg.getByRole('option', { name: n })
  await act(opt('Kazbegi')); await act(opt('Kutaisi')); await act(dlg.getByRole('button', { name: 'Add' })); await settle(p, 700); await act(opt('Tbilisi')); await act(dlg.getByRole('button', { name: 'Remove' })); await settle(p, 700); console.log(one(await dlg.innerText())); await act(b('Cancel')); await settle(p, 700); await say('cancel'); await act(b(/^Houses/)); await settle(p, 900); console.log('again', one(await dlg.innerText()))
  await act(dlg.getByRole('checkbox', { name: /Select all/ }).nth(1)); await settle(p, 200); await act(dlg.getByRole('button', { name: 'Remove' })); await settle(p, 700); console.log('none', one(await dlg.innerText())); await act(b('Save')); await settle(p, 1500); await say('none saved'); await pic(p, 'd5' + o.width)
  await act(b('Undo')); await settle(p, 1500); console.log('undone', await b(/^Houses/).innerText()); await say('undone')
  console.log(await p.locator('button', { hasText: 'This week' }).evaluateAll((a) => a.map((e) => e.outerHTML.slice(0, 200)))); await act(p.locator('button', { hasText: 'This week' }).first()); await settle(p, 600); await act(p.getByRole('option', { name: 'Lost week' })); await settle(p, 1500); await say('lost'); console.log('dl off', await b('Download').isDisabled()); await pic(p, 'd6' + o.width); await act(b('This week')); await settle(p, 1500); await say('back again'); await pic(p, 'd7' + o.width)
  await act(b('Download')); await settle(p, 300); await go('The year'); await settle(p, 1000); console.log(J(await p.evaluate(() => window.L.filter((x) => !/step/.test(x)))), await p.evaluate(() => window.L.filter((x) => /step/.test(x)).join())); await say('year'); await pic(p, 'd8' + o.width)
  await act(b('Theme')); await act(b('Add a day')); await settle(p, 600); await pic(p, 'd9' + o.width)
 }
}
