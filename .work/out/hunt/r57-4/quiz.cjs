const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('quiz/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'qu' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click()), F = PHONE && await L.finger(p)
  const nav = (n) => go(p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first()), run = B('Run the show')
  const act = async (n) => { await go(run); await p.waitForTimeout(700); await go(p.getByRole('menuitem', { name: n })) }
  if (PART === 'a') {
    await st('menu', () => go(run))
    await st('reveal', () => go(p.getByRole('menuitem', { name: 'Reveal' })), 1300)
    await st('point', () => go(B('Herons')))
    await st('undo', () => go(B('Undo').first()))
    await st('next', () => act('Next'), 1300)
    await st('pull up: reveal', async () => { const b = await run.boundingBox(), x = b.x + 24, y = b.y + 24; if (PHONE) await F.drag([x, y], [x - 4, y - 70], { rest: 400 }); else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y - 70, { steps: 6 }); await p.waitForTimeout(400); await p.mouse.up() } }, 1300)
    await st('turn by press', () => PHONE ? F.tap(80, 200) : p.mouse.click(460, 200), 1200)
    await st('pause', () => act('Pause'), 1000)
    await st('go on', () => go(B('Go on')), 800)
    await st('back', () => act('Back'), 1300)
    await st('menu then tab', async () => { await go(run); await p.waitForTimeout(700); await nav('Hall') }, 1200)
    await st('stage', () => nav('Stage'), 900)
    await st('to the end', async () => { await act('Next'); await p.waitForTimeout(800); await act('Next'); await p.waitForTimeout(800); await act('Finish') }, 1200)
    await st('again', () => go(B('Play again')), 1200)
  }
  if (PART === 'b') {
    await st('hall', () => nav('Hall'))
    await st('at once', () => go(p.getByRole('switch')), 1000)
    await st('not at once, vote', async () => { await go(p.getByRole('switch')); await go(p.getByRole('radio', { name: /Danube/ })) }, 1300)
    await st('change', () => go(p.getByRole('radio', { name: /Rhine/ })), 1300)
    await st('reveal', async () => { await nav('Stage'); await p.waitForTimeout(600); await go(B('Show the answer')) }, 1000)
    await st('hall ended', () => nav('Hall'), 1000)
    await st('hide: open again', async () => { await nav('Stage'); await p.waitForTimeout(600); await go(B('Show the answer')); await p.waitForTimeout(700); await nav('Hall') }, 1000)
    await st('next, hall', async () => { await nav('Stage'); await p.waitForTimeout(600); await act('Next'); await p.waitForTimeout(600); await nav('Hall') }, 1000)
    await st('dark', () => p.evaluate(() => (document.documentElement.dataset.theme = 'dark')))
  }
  if (PART === 'c') {
    await st('teams', () => nav('Teams'))
    await st('take one', async () => { if (PHONE) { const m = await F.mid(p.getByRole('listitem').filter({ hasText: 'Foxes' })); await F.drag([m[0] + 100, m[1]], [m[0] - 30, m[1]]); await p.waitForTimeout(500) } else { await go(p.getByRole('listitem').filter({ hasText: 'Foxes' }).getByRole('button', { name: /^More/ })); await p.waitForTimeout(500) } })
    await st('remove', () => go(PHONE ? p.getByRole('listitem').filter({ hasText: 'Foxes' }).getByRole('button', { name: 'Remove' }) : p.getByRole('menuitem', { name: 'Remove' })), 1000)
    await st('undo', () => go(B('Undo').first()), 1000)
    await st('final', async () => { await go(p.getByRole('button', { name: /Time of/ }).or(p.getByRole('combobox', { name: /Time of/ })).first()); await p.waitForTimeout(600); await go(p.getByRole('option', { name: 'Final', exact: true })) })
    await st('add', () => go(B('Add')))
    await st('city', async () => { await go(p.getByRole('dialog').getByRole('combobox').or(p.getByRole('dialog').getByRole('button', { name: /Where/ })).first()); await p.waitForTimeout(700); await p.keyboard.type('auck') })
    await st('pick', () => go(p.getByRole('option').first()))
    await st('added', () => go(p.getByRole('dialog').getByRole('button', { name: 'Add' })), 1500)
    await st('now', async () => { await go(p.getByRole('button', { name: /Time of/ }).or(p.getByRole('combobox', { name: /Time of/ })).first()); await p.waitForTimeout(600); await go(p.getByRole('option', { name: 'Now' })) })
    for (let i = 0; i < 4; i++) await st('empty ' + i, async () => { const r = p.getByRole('list', { name: 'Teams' }).getByRole('listitem').first(); if (PHONE) { const m = await F.mid(r); await F.drag([m[0] + 100, m[1]], [m[0] - 30, m[1]]); await p.waitForTimeout(500); await go(r.getByRole('button', { name: 'Remove' })) } else { await go(r.getByRole('button', { name: /^More/ })); await p.waitForTimeout(500); await go(p.getByRole('menuitem')) } }, 800)
  }
  await p.done()
}
