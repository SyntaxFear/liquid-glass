const { finger, shot, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const phone = process.env.ONLY === 'phone', T = phone ? 'dp' : 'd'; let i = 0
  const p = await open('depot/App', { width: phone ? 390 : 1280, height: phone ? 844 : 860, touch: phone, wait: 1300, quiet: true, nogl: true }), f = phone ? await finger(p) : null
  const step = async (n, fn, ms = 700) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 250)) } await settle(p, ms); await shot(p, T + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const press = (l) => phone ? f.on(l) : l.click(), btn = (name, exact) => p.getByRole('button', { name, exact }), opt = (name) => p.getByRole('option', { name })
  const keys = async (s) => { for (const c of s) { await press(btn(c, true).last()); await settle(p, 40) } }
  const meter = async () => console.log('  meter', await p.locator('[role=meter]').first().evaluate((e) => [e.getAttribute('aria-valuetext'), [...(e.closest('[class]').parentElement.parentElement.querySelectorAll('li'))].map((l) => l.textContent).join()].join(' | ')).catch(() => '-'))
  const go = async (n) => { await press(btn(/^Apps/)); await settle(p, 700); await press(p.getByRole('dialog').getByText(n, { exact: true })) }
  const part = process.env.PART ?? '1'
  if (part === '1') { await step('wrong pin', () => keys('1111'), 700); await step('waits', async () => {}, 900) }
  await step('pin', () => keys('2580'), 1200); await meter()
  if (part === '1') {
    await step('number', () => keys('10023'))
    await step('one too many', () => p.keyboard.press('4'), 200)
    await step('sheet', () => press(btn('Give it a place')), 1200)
    await step('early', () => press(btn('Put it there')), 700)
    await step('cascader', () => press(btn(/^Where to/)), 800)
    await step('hall b (fails)', () => press(opt('Hall B')), 1100)
    await step('retry', () => press(btn('Retry')), 1100)
    await step('aisle 2', () => press(opt('Aisle 2')), 1100)
    await step('back to hall a, quick c', async () => { await press(opt('Hall A')); await settle(p, 100); await press(opt('Cold room')) }, 1200)
    await step('yard', () => press(opt('Yard')), 900)
    await step('send', () => press(btn('Put it there')), 1300)
    await step('again', () => press(btn(/^Where to/)), 800)
    await step('b 2 3', async () => { await press(opt('Hall B')); await settle(p, 500); await press(opt('Aisle 2')); await settle(p, 900); await press(opt('Shelf 3')) }, 900)
    await step('size', async () => { await press(p.getByRole('combobox', { name: 'Size' }).or(btn(/^Size/)).first()); await settle(p, 600); await press(opt('60 l')) }, 700)
    await step('put', () => press(btn('Put it there')), 1500); await meter()
    await step('hand out', () => press(btn('Hand out').first()), 900); await meter()
    await step('undo', () => press(btn('Undo')), 900); await meter()
  } else {
    await step('shelves', () => go('Shelves'), 2200); await meter()
    await step('open', () => press(btn(/^Look at/)), 900)
    await step('hall b', () => press(opt('Hall B')), 1200)
    await step('retry', () => press(btn('Retry')), 1200)
    await step('search', async () => { await p.getByPlaceholder('Search shelves').fill('shelf') }, 700)
    await step('take', () => press(opt(/Shelf 1/).first()), 700)
    await step('escape', () => p.keyboard.press('Escape'), 700); await meter()
    await step('clear', () => press(btn('Clear').first()), 700); await meter()
    await step('records', () => go('Records'), 1000)
    await step('open first', () => press(p.getByRole('treeitem').filter({ hasText: /^0/ }).first()), 600)
    await step('find', async () => { await p.getByPlaceholder('Search the record').fill('gate') }, 700); console.log(await p.getByRole('treeitem').allInnerTexts())
    await step('other', () => press(p.getByRole('radio', { name: 'The last one' })), 700); console.log(await p.getByRole('treeitem').allInnerTexts())
    await step('empty', () => p.getByPlaceholder('Search the record').fill(''), 700); console.log(await p.getByRole('treeitem').allInnerTexts())
    await step('till', () => go('Till'), 900)
    await step('amount', () => keys(['1', '2', 'Decimal point', '5']))
    await step('pay', () => press(btn('Take the money')), 1300)
    await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 900)
    await step('sign out', async () => { await press(btn(/^Apps/)); await settle(p, 700); await press(btn('Sign out')) }, 1000)
    await step('yes', () => press(btn('Sign out').last()), 1000)
  }
  if (p.errs.length) console.log('ERRS', p.errs)
  await p.done()
}
