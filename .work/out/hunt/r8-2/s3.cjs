const K = require('./kit.cjs')
module.exports = async ({ open }) => {
 for (const way of ['mouse label', 'mouse well', 'keys']) {
  const p = await open('Radios', { theme: 'dark', nogl: true, height: 900 }), k = p.keyboard
  for (const id of ['own', 'kept', 'named', 'cards']) {
    const c = p.locator(`[data-c=${id}]`)
    await c.locator('button[type=submit]').click(); await p.waitForTimeout(500)
    if (way === 'keys') { await c.getByRole('radio').first().focus(); await k.press('Space'); await k.press('ArrowDown') }
    else if (way === 'mouse well') await c.getByRole('radio').nth(1).click({ force: true })
    else await c.getByText('The web').click()
    await p.waitForTimeout(700)
    console.log(way, id, await c.evaluate((e) => JSON.stringify({ data: new FormData(e.querySelector('form')).get('heard'), inv: e.querySelector('[data-slot=field]').hasAttribute('data-invalid'), said: e.querySelector('[data-slot=field-error]')?.textContent, inputs: [...e.querySelectorAll('[data-name=heard] input')].map((i) => [i.type, i.name, i.value, i.checked, i.required, i.validity.valid].join('/')) })))
  }
  if (way === 'mouse label') await p.screenshot({ path: `s3-${process.argv[2]}.png` })
  await p.context().close()
 }
}
