module.exports = async (x) => { const L = require('./lib.cjs')(x), { ok } = x; const y = (p, s) => p.evaluate((s) => Math.round(s ? document.querySelector(s).scrollTop : scrollY), s)
 { const p = await L.page('a/Top'); const up = p.getByRole('button', { name: 'Back to top' })
  await p.flick([200, 600], 0, -350); await p.w(900); let a = await y(p); console.log('flick', a); ok('page scrolls', a > 200)
  await p.evaluate(() => scrollTo(0, 2500)); await p.w(500); ok('there', await up.count() === 1)
  // drag that begins on it scrolls the page and presses nothing
  await p.drag(up, 0, -160); a = await y(p); console.log('drag on it', a, await p.log()); ok('drag on button scrolls', a > 2500)
  await p.drag(up, -200, 0); console.log('side', await y(p), await p.log())
  await p.tap2(up, 700, 100); console.log('long hold', await p.log(), await y(p)); await p.w(1200); console.log(await y(p))
  await p.evaluate(() => scrollTo(0, 3500)); await p.w(600); await p.tap2(up, 60, 180); const b = await y(p); await p.t('touchStart', [200, 400]); await p.w(400); const c = await y(p); await p.w(300); ok('a finger stops it', Math.abs(c - await y(p)) < 2, `${b} ${c}`); await p.t('touchEnd'); await p.w(300)
  await p.drag([200, 400], 0, -100); const e = await y(p); await p.w(500); ok('stays', Math.abs(e - await y(p)) < 60, e + ' ' + await y(p))
  await p.evaluate(() => scrollTo(0, 2500)); await p.w(500); { const at = await p.mid(up); await p.tap2(at, 60, 100); await p.tap2(at, 60, 1500) } ok('double tap goes up', await y(p) === 0, String(await y(p))); console.log(await p.log())
  await p.evaluate(() => scrollTo(0, 2500)); await p.w(400); await p.setViewportSize({ width: 760, height: 390 }); await p.w(500); ok('turned', await up.count() === 1 && (await up.boundingBox()).y + 48 < 390); await p.setViewportSize({ width: 390, height: 760 }); await p.w(500)
  // what is under it once gone
  await p.tap2(up, 60, 1500); ok('up again', await y(p) === 0); await p.done() }
 { const p = await L.page('a/TopSheet'); await p.tap2(p.getByRole('button', { name: 'Terms' }), 60, 1000); const up = p.getByRole('dialog').getByRole('button', { name: 'Back to top' })
  await p.drag([200, 600], 0, -300); await p.drag([200, 600], 0, -300); await p.w(500); console.log('in sheet', await up.count(), await p.shut()); await p.pic('top-sheet')
  if (await up.count()) { for (const ms of [60, 700]) { await p.tap2(up, ms, 1500); console.log('top', ms, await p.evaluate(() => [...document.querySelectorAll('[role=dialog] *')].filter((e) => e.scrollTop).map((e) => e.scrollTop)), await p.shut(), await y(p)); await p.drag([200, 600], 0, -300); await p.drag([200, 600], 0, -300); await p.w(500) } }
  ok('sheet open', await p.getByRole('dialog').count() === 1); await p.done() }
 { const p = await L.page('a/TopDialog'); await p.tap2(p.getByRole('button', { name: 'Open' }), 60, 1000); const up = p.getByRole('button', { name: 'Back to top' }); await p.drag('#box', 0, -150); await p.drag('#box', 0, -150); await p.w(400); await p.pic('top-dialog'); await p.tap2(up, 60, 1500); ok('dialog up', await y(p, '#box') === 0 && await p.getByRole('dialog').count() === 1); await p.done() }
 for (const how of ['Page', 'Sheet', 'Dialog', 'Popover']) for (const id of ['basic', 'progress']) { const p = await L.page('a/All'); await p.show('glass-back-to-top-' + id, how); const up = p.getByRole('button', { name: 'Back to top' }), box = p.locator('[aria-label=Log]')
  if (how === 'Page') await up.scrollIntoViewIfNeeded(); await p.tap2(up, 60, 1300); ok(`${how} ${id} up`, await y(p, '[aria-label=Log]') === 0 && !(await p.shut())); await p.drag(box, 0, -200, { ms: 30 }); await p.w(400); ok(`${how} ${id} again`, await up.count() === 1 && !(await p.shut()), String(await y(p, '[aria-label=Log]'))); if (await up.count()) await p.tap2(up, 600, 1300); ok('held', !(await p.shut())); ok('width', await p.wide() <= 0, String(await p.wide())); await p.done() }
}
