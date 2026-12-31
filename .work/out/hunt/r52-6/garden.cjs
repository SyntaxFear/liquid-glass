const { finger, shot, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const phone = process.env.ONLY === 'phone', T = phone ? 'ap' : 'a'; let i = 0
  const p = await open('garden/App', { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 1300, quiet: true, nogl: true }), f = phone ? await finger(p) : null
  const step = async (n, fn, ms = 700) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 250)) } await settle(p, ms); await shot(p, T + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const press = (l) => phone ? f.on(l) : l.click(), btn = (name, exact) => p.getByRole('button', { name, exact }), D = p.getByRole('dialog').first()
  const words = async () => console.log('  ', (await D.locator('article').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').slice(0, 50)).join(' | '))
  await step('hand on by menu', async () => { await press(btn(/^More on Beans/)); await settle(p, 600); await press(p.getByRole('menuitem', { name: 'Hand on' })) }, 1300)
  await step('gus, far off', () => press(p.getByRole('dialog').getByText('Gus', { exact: true })), 1300)
  await step('others', () => press(btn(/other/)), 800)
  await step('load more fails', () => press(btn('Load more')), 900)
  await step('talk', () => press(btn('Talk about Roses')), 1200); await words()
  await step('reply to ben', async () => { await press(D.getByRole('button', { name: 'Reply Ben' })); await settle(p, 600); await p.keyboard.type('Half a sent') }, 300)
  await step('words come', async () => { await p.evaluate(() => { word(); word('2'); word('1') }); await settle(p, 400); await p.keyboard.type('ence') }, 500); console.log('  field', await p.evaluate(() => document.activeElement.value))
  await step('newest first', () => press(D.getByRole('radio', { name: 'Newest' })), 800); await words(); console.log('  field', await D.locator('textarea').evaluateAll((a) => a.map((x) => x.value).join(' / ')))
  await step('send', async () => { await press(D.getByRole('button', { name: 'Send' }).last()) }, 1300); await words()
  await step('more of a long one', () => press(D.getByRole('button', { name: /^Read more/ }).first()), 600)
  await step('edit, bad', async () => { await press(D.getByRole('button', { name: /^More You/ }).first()); await settle(p, 600); await press(p.getByRole('menuitem', { name: 'Edit' })); await settle(p, 600); await p.keyboard.press('Control+a'); await p.keyboard.type('bad'); await press(btn('Save')) }, 1000)
  await step('cancel', () => press(D.getByRole('button', { name: 'Cancel' }).last()), 600)
  await step('delete one with answers', async () => { await press(D.locator('article').filter({ hasText: 'Done.' }).last().getByRole('button', { name: /^More/ })); await settle(p, 600); await press(p.getByRole('menuitem', { name: 'Delete' })) }, 900); await words()
  await step('two menus', async () => { await press(D.getByRole('button', { name: /^More Ben/ })); await settle(p, 700); const b = await D.getByRole('button', { name: /^More Ada/ }).last().boundingBox(); phone ? await f.tap(b.x + 14, b.y + 14) : await p.mouse.click(b.x + 14, b.y + 14) }, 900)
  await step('hand on from inside', async () => { await press(D.getByRole('button', { name: /^More Ben/ })); await settle(p, 600); await press(p.getByRole('menuitem', { name: 'Hand on' })) }, 1300)
  await step('copy, escape', async () => { await press(p.getByRole('button', { name: /Cop/ })); await settle(p, 400); await p.keyboard.press('Escape') }, 1000)
  await step('escape', () => p.keyboard.press('Escape'), 1000)
  await step('feed', () => p.evaluate(() => { word(); word() }), 700)
  await step('press', () => press(btn(/new$/).first()), 900)
  if (p.errs.length) console.log('ERRS', p.errs)
  await p.done()
}
