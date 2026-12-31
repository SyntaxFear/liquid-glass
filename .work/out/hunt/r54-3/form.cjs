const { focus } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('form/All', { nogl: true })
  for (const k of ['input', 'textarea', 'select', 'pad', 'gradient', 'icon', 'keys', 'seat']) { await p.locator(`form[data-k=${k}] button[type=submit]`).click(); await settle(p, 700); ok(k, await p.evaluate((k) => !!document.activeElement.closest(`form[data-k=${k}] [data-slot=field]`), k), await focus(p)) }
  await p.done()
}
