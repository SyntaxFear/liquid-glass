module.exports = async ({ open }) => {
  const w = (n) => p.waitForTimeout(n); let p
  p = await open('Kept', { theme: 'dark', nogl: true, height: 1000 }); p.setDefaultTimeout(4000); const k = () => p.keyboard
  const t = async (n, f) => { try { await f() } catch (e) { console.log('step', n, e.message.split('\n')[0]) } }
  const kept = () => p.evaluate(() => JSON.stringify(window.kept))
  await t('nat', () => p.getByLabel('nat').fill('nat')); await t('t', () => p.getByLabel('t', { exact: true }).fill('word'))
  await t('s', async () => { await p.getByRole('combobox', { name: 's' }).first().click(); await w(700); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Beta' }).click(); await w(600) })
  await t('d', async () => { await p.getByRole('spinbutton').first().click(); await k().type('10162026') })
  await t('m', async () => { await p.getByLabel('m', { exact: true }).first().click(); await w(700); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Beta' }).click(); await k().press('Escape'); await w(500) })
  await t('c', async () => { await p.getByLabel('c', { exact: true }).first().click(); await w(700); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Beta' }).click(); await w(500) })
  await t('w', () => p.getByRole('switch').click()); await t('n', () => p.getByRole('button', { name: 'Increase' }).click())
  await t('r', () => p.getByRole('radio', { name: 'Gamma' }).click({ force: true })); await t('g', async () => { await p.getByLabel('g', { exact: true }).first().click(); await k().type('sea'); await k().press('Enter') })
  await t('st', () => p.getByRole('radio', { name: /3/ }).click({ force: true }))
  console.log('before', await kept()); await p.getByRole('button', { name: 'Save' }).click(); await w(60); console.log('btn', await p.getByRole('button', { name: /Sav/ }).textContent(), await p.getByRole('button', { name: /Sav/ }).isDisabled()); await w(1500)
  console.log('after ', await kept()); console.log('sent  ', await p.evaluate(() => JSON.stringify(window.sent))); console.log('shown ', await p.evaluate(() => JSON.stringify([...new FormData(document.querySelector('form'))])))
  console.log('focus ', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 80)))
  await p.context().close()

  p = await open('KitForm', { theme: 'dark', nogl: true }); p.setDefaultTimeout(4000)
  const say = async (n) => console.log(n, JSON.stringify(await p.evaluate(() => ({ s: document.querySelector('[data-s]').textContent, btn: [...document.querySelectorAll('button[type=submit]')].map((b) => b.getAttribute('aria-busy') + b.disabled + b.textContent), inert: document.querySelectorAll('[inert]').length, email: document.querySelector('[name=email]').value, city: new FormData(document.querySelector('form')).get('city'), msg: [...document.querySelectorAll('[role=alert],[role=status],[data-slot=field-error]')].map((e) => e.textContent), focus: document.activeElement.name || document.activeElement.textContent.slice(0, 12) }))))
  const sub = p.locator('button[type=submit]')
  await sub.click(); await w(300); await say('empty')
  await p.locator('[name=email]').fill('a@b.co'); await sub.click(); await w(250); await say('sending'); await w(1500); await say('refused'); await p.screenshot({ path: 'kit1.png', clip: { x: 0, y: 0, width: 500, height: 420 } })
  await p.locator('[name=email]').fill('c@b.co'); await sub.click(); await w(250); await say('sending'); await sub.click({ force: true }).catch(() => {}); await w(2500); await say('sent'); await p.screenshot({ path: 'kit2.png', clip: { x: 0, y: 0, width: 500, height: 420 } })
  await p.context().close()

  p = await open('Optimistic', { theme: 'dark', nogl: true }); p.setDefaultTimeout(4000)
  const st = async (n) => console.log(n, await p.evaluate(() => JSON.stringify(window.opt) + ' nat=' + document.querySelector('[aria-label=nat]').checked + ' sw=' + document.querySelector('[role=switch]').getAttribute('aria-checked') + ' tick=' + (document.querySelectorAll('[role=checkbox]')[0]?.getAttribute('aria-checked') ?? [...document.querySelectorAll('input[type=checkbox]')].map((c) => c.checked)) + ' tab=' + [...document.querySelectorAll('[role=radio][aria-checked=true],input[type=radio]:checked')].map((r) => r.textContent || r.value) + ' sel=' + document.querySelector('[role=combobox]').textContent))
  for (const refuse of [0, 1]) {
    if (refuse) await p.getByLabel('refuse').check()
    for (const [n, f] of [['nat', () => p.getByLabel('nat').click()], ['switch', () => p.getByRole('switch').click()], ['tick', () => p.getByRole('checkbox', { name: 'Tick' }).click()], ['tabs', () => p.getByRole('radio', { name: 'Gamma' }).first().click()], ['radio', () => p.getByRole('radio', { name: refuse ? 'Alpha' : 'Beta' }).last().click({ force: true })], ['sel', async () => { await p.getByRole('combobox').click(); await w(700); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: refuse ? 'Gamma' : 'Beta' }).click() }]]) await t(n, async () => { await f(); await w(150); await st(`${refuse ? 'REFUSED ' : ''}${n} now `); await w(1600); await st(`${refuse ? 'REFUSED ' : ''}${n} then`) })
  }
}
