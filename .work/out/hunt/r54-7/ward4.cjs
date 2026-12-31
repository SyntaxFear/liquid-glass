const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('ward/App', { nogl: !process.env.GL, width: 1280, height: 900, wait: 1300, theme: process.env.GL ? 'dark' : 'light' })
  const { pic, step, foc } = require(D + '/lib.cjs')(x, p, process.env.GL ? 'g' : 'q'), K = async (...k) => { for (const c of k) { await p.keyboard.press(c); await settle(p, 90) } }
  const to = async (re, k = 'Tab') => { for (let i = 0; i < 30; i++) { if (re.test(await foc())) return; await K(k) } throw new Error('not reached ' + re + ' at ' + await foc()) }
  await step('shift', () => p.getByRole('link', { name: 'Shift' }).click())
  await step('tick by keys', async () => { await to(/option/); await K('Space', 'ArrowDown', 'ArrowDown', 'Space'); await to(/Add/); await K('Enter') }, 700); await pic(1)
  await step('dark, back all', async () => { await p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }); await to(/On the ward/); await K('Space'); await to(/Remove/, 'Shift+Tab'); await K('Enter') }, 700); await pic(2)
  await step('dblclick Ada, Dai', async () => { await p.getByRole('option', { name: /Ada/ }).dblclick(); await settle(p, 400); await p.getByRole('option', { name: /Dai/ }).dblclick() }, 500)
  await step('send twice', async () => { await to(/Set the shift/); await K('Enter') ; await settle(p, 1000); await K('Enter') }, 1300)
  await step('team', () => p.getByRole('link', { name: 'Night team' }).click(), 900); await pic(3)
  await step('tree keys', async () => { await to(/treeitem/); await K('ArrowRight', 'Enter') }); await step('home', async () => { await to(/Send home/); await K('Enter') }, 800); await pic(4)
  await step('F6/undo by keys', async () => { await K('F6'); await to(/Undo/); await K('Enter') }, 900); await pic(5)
  await step('away and back', async () => { await p.getByRole('link', { name: 'Patients' }).click(); await settle(p, 500); await p.getByRole('link', { name: 'Night team' }).click() }, 900); await pic(6)
  await p.done()
}
