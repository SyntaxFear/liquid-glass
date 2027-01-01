module.exports = async ({ open, ok, settle }) => { for (const [s, away] of [['Cards', 'Next card'], ['Flip', 'Turn over'], ['Hidden', 'Other']]) {
  const p = await open('kb/' + s, { nogl: true }), key = (k) => p.locator(`[data-glass-key="${k}"]`), all = () => p.locator('#all').textContent()
  if (s === 'Flip') { await p.getByRole('button', { name: away }).click(); await settle(p, 900) }
  await p.getByRole('textbox', { name: 'Name' }).click(); await key('a').click(); const was = await all(); ok(`${s}: it writes`, /a/.test(was), was)
  await p.getByRole('button', { name: away }).click(); await settle(p, 900); await key('b').click(); await settle(p, 300)
  ok(`${s}: nothing is written in a field that is out of sight`, (await all()) === was, `${was} -> ${await all()}`)
  await p.done() } }
