const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('hall/App', { nogl: true, width: process.env.PHONE ? 390 : 1100, height: 900, touch: !!process.env.PHONE })
  const N = process.env.PHONE ? 'hm' : 'ha', { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, N)
  const go = (l) => process.env.PHONE ? l.tap() : l.click()
  const kb = () => p.getByRole('group', { name: 'Keyboard' }).last()
  const key = async (...ks) => { for (const k of ks) { await go(kb().getByRole('button', { name: k, exact: true })); await settle(p, 90) } }
  await pic(1); console.log(await kb().getByRole('button').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') || e.textContent).join(' ')))
  await step('field', () => go(p.getByRole('combobox', { name: 'Maker' })))
  await step('zo, pick', async () => { await key('z', 'o'); await settle(p, 300); await go(p.getByRole('option', { name: 'Zoë Müller' })) }); await step('go on', () => go(b('Go on')), 800)
  await step('Käse', async () => { await go(p.getByRole('radio', { name: 'qwertz' })); await go(p.locator('form input').first()); await key('Shift', 'K', 'ä', 's', 'e') })
  await step('kilos', async () => { await go(p.locator('form input').nth(1)); await key('123', '4', '0') }); await pic(1)
  await step('return sends', () => key('return'), 1400); await pic(2)
  await step('mend', async () => { await key('ABC').catch(() => key('abc')); await key('space', 'a', 'l', 't') }); await pic(3); await step('send', () => key('return'), 1600); await pic(4)
  await step('dialog name', async () => { await go(p.getByRole('textbox', { name: 'Name of the wheel' })); await key('Shift', 'Shift', 'B', 'I', 'G', 'Delete') }); console.log(await p.getByRole('textbox', { name: 'Name of the wheel' }).inputValue()); await pic(5)
  await step('done', () => go(b('Done')), 1000); await pic(6)
  await step('type again without a field', () => key('a')); console.log('maker field', await p.getByRole('combobox', { name: 'Maker' }).inputValue())
  await step('market', () => go(p.getByRole('radio', { name: 'Market' })), 1500); await pic(7)
  await p.done()
}
