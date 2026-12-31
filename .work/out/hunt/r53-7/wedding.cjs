const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 1280, height: 860 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'wed')
  const tab = (n) => p.getByRole('radio', { name: n, exact: true }).click()
  await pic(1)
  const bar = async (n) => { const s = p.getByRole('slider', { name: 'The plan' }); return s.boundingBox() }
  const g = await p.locator('[aria-label="The plan"]').first().boundingBox(); console.log('gantt', JSON.stringify(g))
  await p.getByRole('slider', { name: 'The plan' }).focus()
  await step('down, lift, right 3', async () => { for (const k of ['ArrowDown', 'Space', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'Space']) { await p.keyboard.press(k); await settle(p, 120) } }, 900); await pic(2)
  await step('undo', () => b('Undo').click(), 900)
  await step('again, refused', async () => { await p.getByRole('slider').first().focus(); for (const k of ['Space', 'ArrowRight', 'Space']) { await p.keyboard.press(k); await settle(p, 120) } }, 1500); await pic(3)
  await step('money', () => tab('Money'), 1000); await pic(4)
  await step('tick cake', () => p.getByRole('checkbox', { name: /Cake/ }).click())
  await step('change', () => b('Change').click()); await pic(5)
  await step('cost', async () => { await p.getByRole('dialog').locator('input[inputmode]').first().fill('520'); await p.keyboard.press('Enter') }, 1000); await pic(6)
  await step('who', async () => { await p.getByRole('combobox', { name: /Paid/ }).click(); await settle(p, 500); await p.getByRole('option', { name: 'Uncle Zaza' }).click() }, 700)
  await step('save', () => b(/^Save/).click(), 1500); await pic(7)
  await step('save again', () => b(/^Save/).click(), 1500)
  await step('tick group', () => p.getByRole('checkbox', { name: /At the table/ }).click())
  await step('take off', () => b('Take off').click()); await step('yes', () => b('Take off').last().click(), 1300); await pic(8)
  await step('tile', async () => { await p.getByRole('slider', { name: 'Where it goes' }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight') }); await pic(9)
  await step('undo', () => b('Undo').first().click(), 1500); await pic(10)
  await step('sankey', async () => { await p.getByRole('slider', { name: 'Who pays what' }).focus(); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight') }); await pic(11)
  console.log(await p.getByRole('slider', { name: 'Who pays what' }).getAttribute('aria-valuetext'))
  await p.done()
}
