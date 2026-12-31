const { finger, shot, tree, said, foc, wide, F } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const phone = process.env.ONLY === 'phone', gl = !!process.env.GL, T = phone ? 'nq' : 'nn'; let i = 0
  const p = await open('news2/App', { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 1500, quiet: true, nogl: !gl }), f = phone ? await finger(p) : null
  const step = async (n, fn, ms = 700) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 250)) } await settle(p, ms); await shot(p, T + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const press = (l) => phone ? f.on(l) : l.click(), btn = (name, exact) => p.getByRole('button', { name, exact })
  const list = async () => console.log('  feed', (await p.locator('article').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ')).join(' | '))
  const sk = () => p.locator('[role=slider]').first(), val = async () => console.log('  sankey', await sk().getAttribute('aria-valuetext').catch(() => 'none'))
  await step('arabic', async () => { await press(btn(/^Language|^Sprache/)); await settle(p, 600); await press(p.getByRole('menuitemradio', { name: /العربية/ })) }, 1300); await val()
  await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 900)
  await step('share', () => press(btn('مشاركة')), 1300)
  await step('send fails', () => press(btn(/^KM|^Kwame/)), 1300)
  await step('send', () => press(btn(/^KM|^Kwame/)), 2000)
  await step('share again', () => press(btn('مشاركة')), 1300)
  await step('copy', () => press(btn(/Cop|cop/)), 600)
  await step('ask readers', () => press(btn(/Ask the/)), 1500)
  await step('english', async () => { await press(btn(/^Language/)); await settle(p, 600); await press(p.getByRole('menuitemradio', { name: /English/ })) }, 1200)
  await step('light', () => p.evaluate(() => { document.documentElement.dataset.theme = 'light' }), 900)
  await step('reply', async () => { await press(btn(/^Reply/).nth(1)); await settle(p, 700); await p.keyboard.type('fail'); await press(btn('Send').last()) }, 1500)
  await step('again', async () => { await p.locator('textarea:visible').last().fill('Thank you, Ana'); await press(btn('Send').last()) }, 1500); await list()
  await step('like', () => press(btn(/^Like/).first()))
  await step('delete', async () => { await press(btn(/^More|options|menu/i).last()); await settle(p, 600); await press(p.getByRole('menuitem', { name: 'Delete' })) }, 1200); await list()
  await step('undo', () => press(btn('Undo').first()), 1000); await list()
  await step('edit', async () => { await press(btn(/^More|options|menu/i).last()); await settle(p, 600); await press(p.getByRole('menuitem', { name: 'Edit' })); await settle(p, 600); await p.keyboard.type(' Bye'); await press(btn('Save')) }, 1200); await list()
  await step('live again', () => press(p.getByRole('radio', { name: 'Live' }).or(p.getByRole('tab', { name: 'Live' }))), 1000); await list()
  console.log((await p.locator('#root').ariaSnapshot()).slice(0, 1500)); if (p.errs.length) console.log('ERRS', p.errs)
  await p.done()
}
