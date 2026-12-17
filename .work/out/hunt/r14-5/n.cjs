const T = (n) => `[data-n="${n}"]`
module.exports = async ({ open, ok }) => {
  let p = await open('Nums', { nogl: true, height: 1000 }); p.setDefaultTimeout(6000); const k = p.keyboard, w = (n) => p.waitForTimeout(n)
  const f = (n) => p.locator(`[data-slot=field]`).filter({ has: p.locator(`label, [data-slot=field-label]`).filter({ hasText: new RegExp(`^${n}$`) }) }).first()
  const send = async () => { await p.getByRole('button', { name: 'Send' }).click(); await w(400); return p.evaluate(() => ({ form: [...new FormData(document.querySelector('form'))].map((x) => x.join('=')).join(' '), errs: [...document.querySelectorAll('[data-slot=field][data-invalid]')].map((e) => e.innerText.replace(/\s+/g, ' ')), out: document.querySelector('[data-out]').textContent })) }
  console.log('start', JSON.stringify(await send()))
  await p.screenshot({ path: __dirname + '/nums.png' })
  const type = async (n, t) => { const i = f(n).locator('input:not([type=hidden])').first(); await i.click(); await k.press('Control+a'); await k.type(t); await k.press('Tab'); await w(400); return `${n} "${t}" -> shown ${await i.inputValue()} form ${await p.evaluate((n) => new FormData(document.querySelector('form')).getAll(n.toLowerCase()).join(), n)}` }
  for (const [n, t] of [['A', '-3'], ['A', '−4'], ['A', '99'], ['A', '1e3'], ['A', '--'], ['A', ''], ['A', '.5'], ['C', '0.25'], ['C', ',5'], ['E', '45'], ['E', '45%'], ['F', '-1,234.50'], ['F', '€ 20'], ['B', '123456789012345678901234'], ['K', '20'], ['K', '7'], ['D', '0'], ['D', '3']]) console.log(await type(n, t).catch((e) => n + ' BROKE ' + e.message.slice(0, 200)))
  const up = async (n, times, way = 'Increase') => { for (let i = 0; i < times; i++) await f(n).getByRole('button', { name: way }).click({ force: true }); await w(500); return f(n).locator('input:not([type=hidden])').first().inputValue() }
  console.log('K up x5', await up('K', 5), 'K down', await up('K', 1, 'Decrease')); await type('C', '0.1'); console.log('C 0.1 + 0.1 x3', await up('C', 3)); console.log('B up', await up('B', 1)); console.log('E up', await up('E', 3))
  console.log('after', JSON.stringify(await send()))
  await p.locator('button[type=reset]').click(); await w(500); console.log('reset', JSON.stringify(await p.evaluate(() => [...new FormData(document.querySelector('form'))].map((x) => x.join('=')).join(' '))), await f('A').locator('input:not([type=hidden])').first().inputValue(), await f('G').locator('input:not([type=hidden])').first().inputValue())
  await p.screenshot({ path: __dirname + '/nums2.png' }); await p.context().close()
}
