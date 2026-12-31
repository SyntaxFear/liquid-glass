const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('dash/Dash', { nogl: true, width: 1280, height: 860, wait: 400 }), L = console.log
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 120) } }
  const b = (name) => p.getByRole('button', { name, exact: true }), ul = p.getByRole('list', { name: 'Events' })
  L('early', await p.getByText('Loading').count()); await settle(p, 900); await shot(p, 'd1a')
  const rows = () => ul.locator('> li').allInnerTexts().then((t) => [t.length, t[0]?.replace(/\n/g, '|'), t.at(-1)?.replace(/\n/g, '|')])
  L(await rows())
  await ul.getByRole('button').nth(1).click(); await settle(p, 500); const tree = p.getByRole('tree'); L(await tree.getAttribute('aria-label'), await tree.getByRole('treeitem').allInnerTexts())
  await tree.getByRole('treeitem', { name: /visitor/ }).click(); await settle(p, 400); L(await said(p), (await tree.getByRole('treeitem').count()))
  await ul.getByRole('button').nth(2).click(); await settle(p, 500); L('another, open stays', await tree.getByRole('treeitem').allInnerTexts()); 
  await p.getByRole('textbox', { name: 'Search in it' }).or(p.getByRole('searchbox', { name: 'Search in it' })).fill('kyoto'); await settle(p, 500); L('found', await tree.getByRole('treeitem').allInnerTexts().catch(() => 'no tree')); await shot(p, 'd1b'); await ul.getByRole('button').nth(3).click(); await settle(p, 500); L('search and another', await p.getByRole('treeitem').allInnerTexts(), await p.getByText('No results').count()); await shot(p, 'd1c')
  // by keys through the list
  await ul.getByRole('button').first().focus(); await k('Tab', 'Tab', 'Enter'); await settle(p, 400); L(await F(p), 'title', await p.getByText('.json').innerText())
  // to the oldest: fails, back, again
  await b('To the oldest').click(); await settle(p, 1600); L('failed', await said(p), await p.getByText('Could not load more').count(), await rows()); await shot(p, 'd1d'); await b('To the newest').click(); await settle(p, 900); await b('To the oldest').click(); await settle(p, 1900); L('again', await said(p), await rows(), await p.getByRole('button', { name: /Events/ }).innerText()); await shot(p, 'd1e')
  await p.evaluate(() => window.newEvent()); await settle(p, 600); L('a new one above', await rows()); 
  await p.getByRole('textbox', { name: 'Filter' }).fill('ferry'); await settle(p, 700); L('filter', await rows(), 'viewer', await p.getByTestId('none').count(), await p.getByText('.json').allInnerTexts()); await shot(p, 'd1f'); await p.getByRole('textbox', { name: 'Filter' }).fill('zzz'); await settle(p, 500); L('none', await rows(), await p.getByText('Nothing found').count(), await said(p)); await p.getByRole('textbox', { name: 'Filter' }).fill(''); await settle(p, 500); L(await rows())
  // the zone
  await b('Settings').click(); await settle(p, 400); const z = p.getByRole('combobox', { name: 'Times are shown in' }); await z.click(); await settle(p, 500); await shot(p, 'd1g'); await p.keyboard.type('mumbai'); await settle(p, 400); L(await p.getByRole('option').allInnerTexts()); await k('Enter'); await settle(p, 400); L(await said(p), await z.inputValue(), await p.getByText('The newest event').innerText()); await b('Clear').first().click(); await settle(p, 300); L('cleared', await said(p), await p.getByText('The newest event').innerText()); await z.fill('+4'); await settle(p, 400); L((await p.getByRole('option').allInnerTexts()).slice(0, 4)); await k('ArrowDown', 'Enter'); await settle(p, 300); L(await said(p)); await b('Events').or(p.getByRole('button', { name: /^Events/ })).first().click(); await settle(p, 600); L(await rows()); await shot(p, 'd1h')
  await p.done()
}
