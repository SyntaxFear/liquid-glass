module.exports = async ({ open, ok, settle }) => {
  let p = await open('find/Part', { nogl: true }); const at = () => p.evaluate(() => [document.documentElement.dataset.theme, document.querySelector('#part').dataset.theme].join())
  await p.getByRole('radiogroup', { name: 'Theme' }).getByRole('radio', { name: 'Light' }).click(); await p.getByRole('radiogroup', { name: 'Part' }).getByRole('radio', { name: 'Dark' }).click(); await settle(p, 200); const was = await at(); await p.reload(); await settle(p, 900); const now = await at()
  ok('a part turned dark: after a reload the page is as it was', was === 'light,dark' && now === was, `${was} -> ${now}`); await p.done()
  p = await open('find/Same', { nogl: true }); await p.locator('[role=tab]').first().click(); const says = () => p.locator('[role=status]').first().evaluate((e) => e.textContent); await p.keyboard.press('Delete'); await settle(p, 200); const one = await says(); await p.keyboard.press('Delete'); await settle(p, 200); const two = await says()
  ok('two tabs of one name closed: each is said', one !== two && two.trim() === 'Untitled closed', JSON.stringify([one, two])); await p.done()
}
