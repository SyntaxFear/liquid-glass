const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH, N = T ? 'at' : 'am'
  const p = await open('wash/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, lang: 'de', dir: process.env.DIRN || 'ltr' })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click(), dlg = () => p.getByRole('dialog').last()
  const tab = (n) => go(p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).first())
  await settle(p, 1000)
  await step('news', () => go(b(/Neues/)), 1000); await pic(1); await step('coat', () => go(dlg().getByRole('link', { name: /Mantel/ })), 700); await step('a new one while open', () => p.evaluate(() => done('j2')), 900); await pic(2); await step('zu', () => go(b('Zu')), 900); await pic(3)
  await step('mantel', () => go(b(/Mantel/)), 900); await pic(4); await step('abgeholt', () => go(b('Abgeholt')), 900); await pic(5); await step('zurück', () => go(b('Zurück')), 1000); await pic(6)
  await step('annahme', () => tab('Annahme'), 900); await pic(7); await step('early', () => go(b('Annehmen')), 900); await pic(8); await step('what', () => go(b(/Wählen/)), 900); await pic(9); await step('teppich', () => go(p.getByRole('gridcell', { name: 'Teppich' })), 900)
  await step('90 Grad', async () => { const w = p.getByRole('listbox'); await w.focus(); await p.keyboard.press('End') }, 900); await step('stoff', () => go(b(/Stoff/).or(p.getByRole('combobox', { name: /Stoff/ })).first()), 800); await step('wolle', () => go(p.getByRole('option', { name: 'Wolle', exact: true })), 1100); await pic(10)
  await step('rechnen', () => go(b('Rechnen')), 1000); await step('x 2,5', async () => { for (const k of ['Times', '2', 'Decimal point', '5', 'Equals']) await go(b(k)) }, 500); await pic(11); await step('ok', () => go(b('Übernehmen')), 900); await pic(12)
  await step('annehmen', () => go(b('Annehmen')), 1200); await pic(13); await step('reset', () => go(b('Zurücksetzen')), 900); await pic(14); await step('what', () => go(b(/Wählen/)), 900); await step('hemd', () => go(p.getByRole('gridcell', { name: 'Hemd' })), 800); await step('annehmen', () => go(b('Annehmen')), 1900); await pic(15)
  await step('laden', () => tab('Laden'), 1000); await pic(16); await step('musik', () => go(b('Musik im Laden')), 1000); await step('spiel', () => go(dlg().getByRole('button', { name: /Play/ }).first()), 900); await pic(17); await step('zu', () => go(b('Zu')), 900); await pic(18)
  await p.done()
}
