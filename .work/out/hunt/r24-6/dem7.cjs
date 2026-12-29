module.exports = async ({ open, ok }) => {
  for (const o of [{ nogl: true }, { phone: true, nogl: true }, { phone: true }]) {
    const p = await open('glass-icon-picker-panel', o)
    const cur = () => p.locator('[aria-current]').evaluateAll((a) => a.map((x) => x.getAttribute('aria-label')).join())
    const head = () => p.getByText('Invoices').locator('svg').first().evaluate((e) => e.innerHTML)
    console.log('start', await cur()); for (const name of ['rocket', 'music note']) { const was = await head(), c = p.getByLabel(name, { exact: true }).last(); o.phone ? await c.tap() : await c.click(); await p.waitForTimeout(700); console.log(name, '->', await cur()); ok((await cur()).toLowerCase() === name, 'chosen ' + name); ok(await head() !== was, 'icon above changed') }
    await p.context().close()
  }
}
