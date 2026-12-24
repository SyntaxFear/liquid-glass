module.exports = async ({ open }) => {
  const p = await open('Echo', { theme: 'dark', nogl: true, height: 1500 }); p.setDefaultTimeout(4000); const k = p.keyboard, w = (n) => p.waitForTimeout(n)
  const t = async (n, f) => { try { await f() } catch (e) { console.log('step', n, e.message.split('\n')[0]) } }
  const fill = async (name) => { return p.locator("[data-slot=field]").filter({ has: p.locator("label, legend, [data-slot=field-label]", { hasText: new RegExp("^" + name + "$") }) }) }
  await t('native', () => p.locator('[name=native]').fill('nat')); await t('nsel', () => p.locator('[name=nsel]').selectOption('b'))
  for (const n of ['text', 'area', 'phone', 'pass']) await t(n, async () => { await p.getByLabel(n, { exact: true }).first().click(); await k.type(n === 'phone' ? '2015550123' : 'word') })
  await t('num', async () => { await p.getByLabel('num').first().click(); await k.type('7'); await k.press('Tab') })
  await t('select', async () => { await p.getByRole('combobox', { name: 'select' }).first().click(); await w(700); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Beta' }).click(); await w(600) })
  await t('natsel', () => p.locator('select[name=natsel]').selectOption('b'))
  await t('date', async () => { const f = await fill('date'); await f.getByRole('spinbutton').or(f.locator('input:visible')).first().click(); await k.type('10162026'); await k.press('Tab') })
  await t('time', async () => { const f = await fill('time'); await f.getByRole('spinbutton').or(f.locator('input:visible')).first().click(); await k.type('0930a'); await k.press('Tab') })
  await t('combo', async () => { await (await fill('combo')).locator('input').first().click(); await w(600); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Beta' }).click(); await w(500) })
  await t('multi', async () => { await (await fill('multi')).locator('input').first().click(); await w(600); await p.locator('[data-glass-popup] [role=option]:visible', { hasText: 'Beta' }).click(); await k.press('Escape'); await w(500) })
  await t('list', async () => (await fill('list')).getByRole('option', { name: 'Beta' }).click())
  await t('tags', async () => { await (await fill('tags')).locator('input').first().click(); await k.type('sea'); await k.press('Enter') })
  await t('otp', async () => { await (await fill('otp')).locator('input').first().click(); await k.type('1234') })
  await t('rate', async () => (await fill('rate')).getByRole('radio').nth(2).click({ force: true }))
  await t('cards', async () => (await fill('cards')).getByText('Beta').click())
  await t('switch', () => p.getByRole('switch').click()); await t('check', () => p.getByRole('checkbox', { name: 'check' }).click())
  await t('radio', () => p.locator('[role=radiogroup]', { hasText: 'Beta' }).filter({ hasText: 'radio' }).getByText('Beta').click().catch(() => p.getByRole('radio', { name: 'Beta' }).last().click()))
  await t('range', async () => { await p.getByRole('slider', { name: 'range' }).focus(); await k.press('End') })
  await t('rich', async () => { await p.locator('[contenteditable=true]').click(); await k.type('hello') })
  const form = () => p.evaluate(() => { const d = new FormData(document.querySelector('form')); const o = {}; for (const k of new Set(d.keys())) o[k] = d.getAll(k).join('+'); return o })
  const a = await form(); console.log('typed ', JSON.stringify(a))
  for (let i = 0; i < 2; i++) {
    await p.getByRole('button', { name: 'Save' }).click(); await w(1800)
    const b = await form(); console.log('after ', await p.locator('[data-n]').textContent())
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[k] !== b[k]) console.log('   LOST', k, JSON.stringify(a[k]), '->', JSON.stringify(b[k]))
    await p.screenshot({ path: `a1-${i}.png` })
  }
}
