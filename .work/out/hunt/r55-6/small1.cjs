const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, settle, ok } = x
  { const p = await open('small/Keep', { nogl: true, width: 800, height: 760 }), { pic, step, b } = require(D + '/lib.cjs')(x, p, 'sk'); const tab = (n) => p.getByRole('tab', { name: n }).click()
  const top = () => p.evaluate(() => [...document.querySelectorAll('[data-slot=scroll-area-viewport]')].filter((e) => e.clientHeight)[0]?.scrollTop)
  await step('scroll', async () => { await p.mouse.move(300, 250); await p.mouse.wheel(0, 9000) }, 700); console.log(await top())
  await step('note', async () => { await p.getByRole('button', { name: 'Note' }).nth(4).click(); await settle(p, 800); await p.keyboard.type('good pace', { delay: 60 }); await p.keyboard.press('Home'); await p.keyboard.type('A '); await p.keyboard.press('End') }, 1200); await pic(1)
  await step('esc', () => p.keyboard.press('Escape'), 700); console.log(await top())
  await step('out', async () => { await p.getByRole('button', { name: 'Out' }).nth(5).click() }, 1500); await step('yes', () => p.getByRole('dialog').or(p.getByRole('alertdialog')).getByRole('button', { name: 'Out' }).click(), 900); await pic(2)
  await step('map', () => tab('Route'), 400); await step('draw', async () => { const r = await p.getByRole('application').boundingBox(); await p.mouse.move(r.x + 100, r.y + 60); await p.mouse.down(); await p.mouse.move(r.x + 200, r.y + 120, { steps: 6 }); await p.mouse.up() })
  await step('list', () => tab('Runners'), 500); console.log(await top()); await pic(3); await step('map', () => tab('Route'), 400); await step('undo', () => b('Undo').click()); await pic(4)
  await step('text', () => tab('Rules'), 500); console.log('btt', await b('Back to top').count()); await step('down', async () => { await p.mouse.move(300, 250); await p.mouse.wheel(0, 500) }, 800); await pic(5); await step('sum', () => tab('Sum'), 500); console.log('btt seen', await b('Back to top').count()); await step('type', async () => { await p.locator('[data-glass-key="7"]').click(); await p.keyboard.type('*6='); }); await step('text', () => tab('Rules'), 600); await step('up', () => b('Back to top').click(), 1200); console.log(await p.evaluate(() => document.querySelector('[data-text]').scrollTop)); await pic(6)
  await step('sum', () => tab('Sum'), 500); await pic(7); await p.done() }
  for (const [n, o] of [['w', { width: 1100, height: 900 }], ['m', { width: 700, height: 900 }], ['n', { width: 390, height: 844, touch: true }]]) { const p = await open('small/Board', { nogl: true, ...o }), { step } = require(D + '/lib.cjs')(x, p, 'sb'); await step('plate', async () => { await p.getByRole('textbox', { name: 'Plate' }).click(); await p.keyboard.type('ab-12'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Backspace'); await p.keyboard.type('9 3cd') }); await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${D}/sb-${n}.png`, fullPage: true }); await p.done() }
}
