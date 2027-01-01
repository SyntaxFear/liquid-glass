const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, settle } = x
  const p = await open('wash/App', { theme: 'dark', width: 900, height: 980, lang: 'de' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'ag'), tab = (n) => p.getByRole('radio', { name: n }).click(), flip = (t) => p.evaluate((t) => { document.documentElement.dataset.theme = t }, t), k = async (...a) => { for (const q of a) { await p.keyboard.press(q); await settle(p, 120) } }
  await settle(p, 2500); 
   await step('new', () => tab('Annahme'), 3000); await step('pick', () => b(/Wählen/).click(), 2500); await step('pick keys', () => k('ArrowDown', 'ArrowRight', 'Enter'), 1500); await pic(4)
  await step('rechnen', () => b('Rechnen').click(), 2500); await step('type', async () => { await p.keyboard.type('+3,1'); await k('Enter') }, 800); await pic(5); await step('esc', () => k('Escape'), 1500); await step('light', () => flip('light'), 1500); await pic(6)
  await step('laden', () => tab('Laden'), 1500); await step('musik', () => b('Musik im Laden').click(), 2500); await pic(7); await step('esc', () => k('Escape'), 900)
  await p.done()
}
