const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'wt' : 'wm'
  const p = await open('wind/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 860, touch: T })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { if (T) { await go(b(/sidebar|menu|navigation/i).first()); await settle(p, 800); await go(p.getByRole('dialog').getByRole('link', { name: n })); } else await go(p.getByRole('link', { name: n }).first()) }
  const say = async (n, l) => console.log('   ', n, JSON.stringify(await l.allInnerTexts().catch((e) => e.message)))
  await settle(p, 900)
  await step('notes', () => nav('Notes'), 1700); await pic(1)
  const cloud = p.locator('[aria-label="What the notes say"]').last()
  const at = async (w) => { const r = await p.evaluate((w) => { const e = [...document.querySelectorAll('[data-word]')].find((e) => e.textContent === w)?.getBoundingClientRect(); return e && [e.x + e.width / 2, e.y + e.height / 2] }, w); return r }
  await step('read hot oil', async () => { const [a, c] = await at('hot oil'); T ? await p.touchscreen.tap(a, c) : await p.mouse.move(a, c, { steps: 6 }) }, 700); await pic(2); await say('word', p.locator('#word'))
  await step('send it', () => go(b('Send it to Ines')), 800); await pic(3)
  await step('year while read', async () => { const [a, c] = await at('bearing'); T ? await p.touchscreen.tap(a, c) : await p.mouse.move(a, c, { steps: 6 }); await go(p.getByRole('radio', { name: 'This year' }).or(p.getByRole('tab', { name: 'This year' })).first()) }, 1700); await pic(4); await say('word', p.locator('#word'))
  await step('read lightning', async () => { const [a, c] = await at('lightning'); T ? await p.touchscreen.tap(a, c) : await p.mouse.move(a, c, { steps: 6 }) }, 700); await pic(5)
  await step('files', () => nav('Files'), 900); await pic(6)
  await step('look', () => go(b(/Blade 2/).first()), 1200); await pic(7); const dlg = p.getByRole('dialog').last()
  await step('next', () => go(dlg.getByRole('button', { name: /next/i })), 1000); await pic(8); await step('next', () => go(dlg.getByRole('button', { name: /next/i })), 1000); await pic(9)
  await step('delete it', () => go(dlg.getByRole('button', { name: /^Delete/ })), 1200); await pic(10); await step('undo', () => go(b('Undo')), 1200); await pic(11)
  await step('esc', () => p.keyboard.press('Escape'), 900); await pic(12)
  await step('recorder', () => nav('Recorder'), 900); await step('record', () => go(b('Record')), 500); await step('record', () => go(b('Record')), 700); await pic(13)
  await step('empty', () => go(b('Empty the camera')), 900); await step('yes', () => go(b('Empty it')), 1200); await pic(14); await step('undo', () => go(b('Undo')), 1100); await pic(15)
  await step('work out', () => go(b('Work out')), 900); for (const k of ['+', '1', '0', '%', '=']) await p.keyboard.type(k)
  await settle(p, 500); await pic(16); await step('esc', () => p.keyboard.press('Escape'), 700); await say('earn', p.locator('#earn'))
  await step('dark', () => go(b('Dark')), 900); await pic(17); await step('bell', () => go(b(/Notifications/)), 900); await pic(18); await step('clear', () => go(b(/^Clear$/).first()), 900); await pic(19)
  await p.done()
}
