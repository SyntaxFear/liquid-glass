module.exports = async ({ open, ok, settle }) => {
  let n = 0
  { const p = await open('gl/App', { theme: 'light', width: 1280, height: 900, wait: 2500 }); const b = (x) => p.getByRole('button', { name: x, exact: true }); const s = () => p.screenshot({ path: `${__dirname}/w${++n}.png` })
    const c = await p.getByRole('heading', { name: 'Enamel mug' }).boundingBox(); await p.mouse.move(c.x + 200, c.y + 30, { steps: 4 }); await settle(p, 600); await s()
    await b('Buy Reading lamp').click(); await settle(p, 1500); await s(); await p.getByRole('dialog').getByRole('button', { name: /email/ }).click(); await settle(p, 2600); await p.getByRole('dialog').getByRole('combobox', { name: 'Street address' }).focus(); await p.keyboard.type('12 harb'); await settle(p, 1300); await s(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 600); await b('Order').click(); await settle(p, 4500); await s(); await p.done() }
}
