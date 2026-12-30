module.exports = async ({ open, ok, settle }) => {
  const s = (p, n) => p.screenshot({ path: `${process.env.DIR}/v-${n}.png` })
  if (!process.env.X) for (const o of process.env.L ? [] : [{ theme: 'dark', width: 390, height: 1200, touch: true }]) {
    const n = o.theme; let p = await open('shop/Said', o); await settle(p, 500); await s(p, n + '-1'); await p.done()
    p = await open('shop/Shop', o); await settle(p, 1200); await p.getByRole('button', { name: 'Show Cup' }).click(); await settle(p, 1200); await s(p, n + '-2'); await p.keyboard.press('Escape'); await settle(p, 500); await p.getByRole('button', { name: /^Ana/ }).first().click(); await settle(p, 1500); await s(p, n + '-3'); await p.done()
  }
  const J = (p) => p.evaluate(() => JSON.stringify(window.mine) + ' ' + [...document.querySelectorAll('[data-glass-story-viewer] img')].map((i) => i.alt).join() + ' foc=' + (document.activeElement.ariaLabel || document.activeElement.textContent.slice(0, 20)))
  for (const o of [{ nogl: true }, { nogl: true, touch: true, width: 390, height: 780 }]) { const p = await open('shop/Mine', o); const hit = (l) => o.touch ? l.tap() : l.click(); await hit(p.getByRole('button', { name: /You/ })); await settle(p, 500); await hit(p.getByRole('button', { name: 'More' })); await settle(p, 300); await hit(p.getByRole('menuitem', { name: 'Delete' })); await settle(p, 3000); console.log(await J(p)); await hit(p.getByRole('button', { name: 'Keep' })); await settle(p, 500); console.log(await J(p))
    await hit(p.getByRole('button', { name: 'More' })); await settle(p, 300); await hit(p.getByRole('menuitem', { name: 'Delete' })); await settle(p, 400); await hit(p.getByRole('button', { name: 'Delete' })); await settle(p, 600); console.log('deleted', await J(p)); await settle(p, 5500); console.log('end', await J(p)); await p.done() }
}
