const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('desk/Desk', { nogl: true, width: 1280, height: 860, wait: 1200 }), L = console.log
  const b = (n) => p.getByRole('button', { name: n }), k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 130) } }
  const side = (n) => p.getByRole('button', { name: n, exact: true }).first()
  const bars = () => p.evaluate(() => [...document.querySelectorAll('rect[data-mark=bar]')].map((r) => { const b = r.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.width)] }).join(' | '))
  L(await bars()); const r = await p.locator('rect[data-one="0"][data-mark=bar]').first().boundingBox()
  await p.mouse.move(r.x + 30, r.y + 8); await settle(p, 300); L('hover', await said(p)); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(r.x + 30 + i * 12, r.y + 10); await settle(p, 30) } await shot(p, 'f1'); await p.mouse.up(); await settle(p, 900); L('moved', await said(p), await bars(), await F(p)); await shot(p, 'f2')
  await p.getByRole('button', { name: 'Undo' }).last().click(); await settle(p, 900); L('undo', await bars(), await said(p)); await shot(p, 'f3')
  // by key
  const g = p.getByRole('slider').or(p.locator('[aria-label=Jobs]')).first(); await g.focus(); await k('Home', 'ArrowDown', 'Space', 'ArrowRight', 'ArrowRight', 'Escape'); L('escaped', await said(p), await bars()); await k('Space', 'ArrowRight', 'Shift+ArrowRight', 'Space'); await settle(p, 800); L('by key', await said(p), await bars(), await F(p)); await shot(p, 'f4'); await side('Parts').click(); await settle(p, 500); await side('Plan').click(); await settle(p, 700); L('came back', await bars()); await k('Control+j'); await settle(p, 700); L(await F(p)); await k('Escape'); await settle(p, 500)
  // settings
  await side('Settings').click(); await settle(p, 500); const rec = (n) => p.getByRole('button', { name: new RegExp(n) }).last()
  await rec('New job').click(); await settle(p, 300); await shot(p, 'f5'); await k('Control+Shift+p'); await settle(p, 400); await shot(p, 'f6'); L('refused', await said(p), await p.getByText('That is').allInnerTexts()); await k('Control+b'); await settle(p, 400); L(await said(p), await F(p), await p.getByRole('dialog').count()); await k('Control+j'); await settle(p, 500); L('old key', await p.getByRole('dialog').count()); await k('Control+b'); await settle(p, 700); L('new key', await p.getByRole('dialog').count(), await F(p)); await shot(p, 'f7'); await k('Escape'); await settle(p, 600); L(await F(p))
  await rec('Turn the light').click(); await k('d'); await settle(p, 300); await shot(p, 'f8'); await k('Alt+d'); await settle(p, 400); L(await said(p)); await k('Alt+d'); await settle(p, 700); L(await p.evaluate(() => document.documentElement.dataset.theme), await p.getByRole('radio', { checked: true }).getAttribute('aria-label')); await shot(p, 'f9')
  await p.getByRole('button', { name: /Clear|clear/ }).last().click(); await settle(p, 400); L(await said(p), await F(p)); await rec('Turn the light').click(); await side('Plan').click(); await settle(p, 600); await k('Control+b'); await settle(p, 600); L('left while it listened', await p.getByRole('dialog').count()); await k('Escape'); await settle(p, 500); await shot(p, 'f10')
  await k('Control+Shift+p'); await settle(p, 600); L(await p.getByRole('heading', { level: 1 }).innerText())
  // tree by keys
  await p.getByRole('row', { name: /Brakes/ }).focus(); await k('ArrowDown', 'Space', 'ArrowLeft', 'ArrowLeft', 'ArrowDown', 'ArrowRight'); await settle(p, 800); L(await said(p), await F(p)); await k('ArrowRight', 'Space', 'End', 'Space', 'c'); L(await said(p), await F(p)); await k('ArrowRight'); await settle(p, 700); L(await said(p), await F(p)); await k('ArrowRight'); await settle(p, 800); await k('ArrowRight', 'Space', 'ArrowLeft', 'ArrowLeft'); await settle(p, 600); L(await said(p), await F(p)); await shot(p, 'f11'); await k('Tab', 'Tab', 'Tab', 'Tab'); L(await F(p))
  await p.done()
}
