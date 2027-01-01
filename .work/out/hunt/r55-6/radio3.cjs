const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => { // keys alone
  const { open, settle } = x
  const p = await open('radio/App', { nogl: true, width: 1280, height: 900, wait: 1300 })
  const { pic, step, foc } = require(D + '/lib.cjs')(x, p, 'rk'), K = async (...k) => { for (const s of k) { await p.keyboard.press(s); await settle(p, 60) } }
  const walk = async (n) => { const o = []; for (let i = 0; i < n; i++) { await p.keyboard.press('Tab'); await settle(p, 40); o.push(await foc()) } console.log(o.join('\n  ')) }
  await walk(9)
  const at = (r, n) => p.getByRole(r, { name: n }).first().focus()
  const count = () => p.getByText(/^\d+ contacts$/).allTextContents()
  await step('tab keys', async () => { await at('tab', /Home/); await K('ArrowRight') }); await step('shift left', () => K('Shift+ArrowLeft')); console.log(await p.getByRole('tab').allTextContents(), await p.getByRole('status').allTextContents())
  await step('delete field', () => K('Delete'), 700); await pic(1); console.log(await p.getByRole('status').allTextContents())
  await step('list arrows', async () => { await p.getByRole('list', { name: 'Contacts' }).getByRole('button').first().focus(); await K('ArrowDown', 'ArrowDown', 'End') }, 600); await pic(2); await step('home', () => K('Home'), 500)
  await step('tab in list', () => K('Tab', 'Tab')); await step('enter opens', () => K('Enter'), 900)
  await step('edit', async () => { const o = []; for (let i = 0; i < 5; i++) { o.push(await foc() + '=' + await p.evaluate(() => document.activeElement.value)); await K('Tab') } console.log(o) }); await step('esc', () => K('Escape'), 700)
  await step('heat keys', async () => { await p.getByRole('slider', { name: /Contacts by/ }).focus(); await K('ArrowRight', 'ArrowDown', 'End') }); await pic(3); console.log(await p.getByRole('slider', { name: /Contacts by/ }).getAttribute('aria-valuetext'), await count())
  await step('esc heat', () => K('Escape')); await step('tab out', () => K('Tab')); await step('show all', () => K('Enter')); await pic(4)
  await step('select call, mask edit', async () => { await p.keyboard.press('Control+k'); await settle(p, 800); await p.keyboard.type('ea8/ok1'); await K('Tab', 'Tab'); await p.keyboard.type('31/2'); await K('Tab'); await p.keyboard.type('7:5') }); await pic(5)
  await step('enter', () => K('Enter'), 900); await pic(6)
  await step('esc', () => K('Escape'), 700); await step('reopen', () => p.keyboard.press('Control+k'), 800); await pic(7); await K('Escape'); await settle(p, 600)
  await step('joy', async () => { await p.getByRole('slider', { name: 'Turn the antenna' }).focus(); await p.keyboard.down('ArrowLeft'); await settle(p, 500); await p.keyboard.press('Alt+n'); await settle(p, 300); await p.keyboard.up('ArrowLeft') }); console.log(await p.locator('[data-angle]').textContent())
  await step('end of page, top by keys', async () => { await p.evaluate(() => scrollTo(0, 9999)); await settle(p, 600); await p.getByRole('button', { name: 'Back to top' }).focus(); await K('Enter') }, 1400); await walk(3)
  await p.done()
}
