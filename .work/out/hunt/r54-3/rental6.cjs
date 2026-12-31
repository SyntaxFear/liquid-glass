const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('rental/App', { nogl: true, width: 1280, height: 860 })
  await p.getByRole('button', { name: /^Notifications/ }).click(); await settle(p, 900)
  const c = p.getByRole('button', { name: 'Clear', exact: true }); console.log(await c.evaluateAll((l) => l.map((e) => [e.textContent, e.getAttribute('aria-label'), e.closest('[inert],[aria-hidden]')?.outerHTML.slice(0, 200), JSON.stringify(e.getBoundingClientRect())])))
  await c.first().click(); await settle(p, 900); await pic(p, 'r6a'); console.log(await focus(p)); await p.keyboard.press('Escape'); await settle(p, 600); console.log(await focus(p), await p.getByRole('button', { name: /^Notifications/ }).getAttribute('aria-label'))
  await p.done()
}
