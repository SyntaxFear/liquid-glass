const S = require('./step.cjs'), L = require('./lib.cjs'), PART = process.env.PART ?? 'a', PHONE = !!process.env.PHONE
module.exports = async ({ open, ok }) => {
  const p = await open('rail/App', { nogl: !process.env.GL, theme: process.env.DARK ? 'dark' : 'light', ...(PHONE ? { width: 390, height: 800, touch: true } : { width: 1280, height: 860 }) })
  const st = S(p, 'ra' + (PHONE ? 'p' : 'm') + PART), B = (name, x = true) => p.getByRole('button', { name, exact: x }), go = (l) => (PHONE ? l.tap() : l.click()), F = PHONE && await L.finger(p), D = p.getByRole('dialog')
  const nav = (n) => go(p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).first())
  const pull = async (dx, dy, ms) => { const l = p.getByRole('slider', { name: 'Throttle' }).or(p.getByLabel('Throttle')).first(); await l.scrollIntoViewIfNeeded(); const b = await l.boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; if (PHONE) await F.drag([x, y], [x + dx, y + dy], { rest: ms }); else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y + dy, { steps: 5 }); await p.waitForTimeout(ms); await p.mouse.up() } }
  if (PART === 'a') {
    await st('points A', () => go(B('North points')))
    await st('turn', () => go(D.getByRole('switch')))
    await st('straight to C', async () => { await go(B('South points')); await p.waitForTimeout(700); if (!(await D.count())) await go(B('South points')) })
    await st('done', () => go(D.getByRole('button', { name: 'Done' })))
    await st('lights', () => go(B('Turn the lights on')))
    await st('faster', () => pull(0, -40, 700))
    await st('sideways', () => pull(40, 0, 400))
    await st('slower', () => pull(5, 40, 1200))
    await st('stop', () => go(B('Stop')))
    await st('slow clock', async () => { await go(p.getByRole('switch', { name: 'Fast' })) })
    await st('whistle', () => p.keyboard.press('w'))
    await st('dark', () => p.evaluate(() => (document.documentElement.dataset.theme = 'dark')))
  }
  if (PART === 'b') {
    await st('plan', () => nav('Plan'))
    const ed = p.getByRole('textbox', { name: 'Timetable' })
    await st('type', async () => { await go(ed); await p.keyboard.press('Control+End'); await p.keyboard.type('\nat 08:00 stop "Upper Town", and then wait there for the mail van'); })
    await st('empty, use', async () => { await p.keyboard.press('Control+a'); await p.keyboard.press('Delete'); await go(B('Use it')) })
    await st('no train', async () => { await go(ed); await p.keyboard.type('wait 5'); await go(B('Use it')) }, 1500)
    await st('reset', () => go(B('Back to before')))
    await st('use', async () => { await go(ed); await p.keyboard.press('Control+End'); await p.keyboard.type('\nblow 2'); await go(B('Use it')) }, 1500)
    await st('away, back', async () => { await nav('Fleet'); await p.waitForTimeout(300); await nav('Plan') })
    await st('many lines', async () => { await go(ed); await p.keyboard.press('Control+End'); for (let i = 0; i < 9; i++) await p.keyboard.type('\nwait ' + i) })
    await st('undo', async () => { for (let i = 0; i < 3; i++) await p.keyboard.press('Control+z') })
  }
  if (PART === 'c') {
    await st('fleet', () => nav('Fleet'))
    await st('add', () => go(B('Add a train')))
    await st('scan', () => go(B('Scan it')), 1100)
    await st('read', () => p.waitForTimeout(2200))
    await st('name', async () => { await go(D.getByLabel('Name')); await p.keyboard.type('Night Bird'); await go(B('Add')) }, 1700)
    await st('add, scan, cancel', async () => { await go(B('Add a train')); await p.waitForTimeout(700); await go(B('Scan it')); await p.waitForTimeout(500); await go(B('Cancel')) })
    await st('keys', () => nav('Keys'))
    await st('hear', () => go(p.getByRole('button', { name: /^Whistle/ })))
    await st('taken', () => p.keyboard.press('Space'), 400)
    await st('h', () => p.keyboard.press('h'))
    await st('h blows once', () => p.keyboard.press('h'))
    await st('clear', () => go(B('Clear').or(p.getByRole('button', { name: /Clear/ })).first()))
    await st('h blows not', () => p.keyboard.press('h'))
    await st('esc leaves', async () => { await go(p.getByRole('button', { name: /^Stop/ })); await p.keyboard.press('Escape') })
  }
  await p.done()
}
