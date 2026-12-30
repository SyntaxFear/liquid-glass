module.exports = async ({ open, ok, settle }) => {
  const p = await open('far/All', { nogl: true, height: 2600 })
  const info = await p.evaluate(() => [...document.querySelectorAll('#root input,#root select,#root textarea')].map((e) => [e.type, e.name, e.getAttribute('form'), !!e.form, e.closest('[aria-label]')?.ariaLabel ?? e.ariaLabel].join(' ')))
  const sent = async () => { await p.getByText('Send').click(); return (await p.evaluate(() => window.sent)).join('&') }
  const a = await sent(); console.log(a)
  await p.getByLabel('a', { exact: true }).first().focus(); await p.keyboard.press('ArrowUp')
  await p.getByLabel('X', { exact: true }).first().focus(); await p.keyboard.press('ArrowRight')
  await p.locator('[aria-label=wheel]').first().focus(); await p.keyboard.press('ArrowDown'); await settle(p, 600)
  const z = p.locator('input[role=combobox][aria-label=zone]'); await z.click(); await z.fill('mumbai'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 500)
  await p.locator('[aria-label=inp]').first().fill('q')
  const b = await sent(); console.log(b)
  await p.getByText('Reset').click(); await settle(p, 500); const c = await sent(); console.log(c)
  const A = a.split('&'), C = c.split('&'); A.forEach((x, i) => ok('reset: ' + x, C[i] === x, C[i])); await p.done()
}
