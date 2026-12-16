module.exports = async ({ open }) => {
 for (const at of ['check', 'server']) {
  const p = await open('Every', { theme: 'dark', nogl: true, height: 900, at }); p.setDefaultTimeout(5000); const k = p.keyboard, w = (n) => p.waitForTimeout(n)
  const opt = async () => { await w(700); await p.locator('[role=option]:visible', { hasText: 'Beta' }).and(p.locator('[data-glass-popup] *')).click(); await w(600); }
  const how = {
    Radio: (c) => c.getByText('Beta').click(), Cards: (c) => c.getByText('Beta').click(), CardsMany: (c) => c.getByText('Beta').click(), Listbox: (c) => c.getByRole('option', { name: 'Beta' }).click(),
    Select: async (c) => { await c.getByRole('combobox').click(); await opt() }, Combobox: async (c) => { await c.locator('input').first().click(); await opt() }, Multi: async (c) => { await c.locator('input').first().click(); await opt(); await k.press('Escape') },
    Native: (c) => c.locator('select').selectOption('b'), Rating: (c) => c.getByRole('radio').nth(3).click({ force: true }),
    Date: async (c) => { await c.getByRole('button', { name: /Choose/ }).click(); await w(900); await p.getByRole('gridcell', { name: /15/ }).or(p.locator('[data-date$="-15"]')).first().click(); await w(700) },
    Range: async (c) => { await c.getByRole('button', { name: /Choose/ }).click(); await w(900); const b = p.getByRole('gridcell', { name: /15/ }).or(p.locator('[data-date$="-15"]')); await b.first().click(); await p.getByRole('gridcell', { name: /18/ }).first().click(); await w(900) },
    Time: async (c) => { await c.getByRole('button', { name: /Choose/ }).click(); await w(900); await p.locator('[data-glass-popup] [role=option]:visible').nth(3).click(); await w(700) },
    Check: (c) => c.getByText('Beta').click(), Number: (c) => c.getByRole('button', { name: 'Increase' }).click(), Otp: async (c) => { await c.locator('input').first().click(); await k.type('1234') },
    Tags: async (c) => { await c.locator('input').first().click(); await k.type('sea'); await k.press('Enter') }, Phone: async (c) => { await c.locator('input[type=tel]').click(); await k.type('555123456') },
    Sign: async (c) => { const b = await c.locator('canvas').first().boundingBox(); await p.mouse.move(b.x + 60, b.y + 90); await p.mouse.down(); await p.mouse.move(b.x + 160, b.y + 60, { steps: 8 }); await p.mouse.up() },
    File: async (c) => { const [ch] = await Promise.all([p.waitForEvent('filechooser'), c.getByRole('button').first().click()]); await ch.setFiles({ name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('a') }) }, Area: async (c) => { await c.locator('textarea').click(); await k.type('hi') },
  }
  for (const id of Object.keys(how)) {
    if (process.env.ONLY && !process.env.ONLY.split(',').includes(id)) continue
    const c = p.locator(`[data-c=${id}]`)
    const st = () => c.evaluate((e) => [e.querySelector('[data-slot=field]').hasAttribute('data-invalid'), e.querySelector('[data-slot=field-error]')?.textContent ?? '', e.querySelector('button[type=submit]').textContent.slice(-9)].join('|'))
    try { await c.locator('button[type=submit]').click(); await w(500); const a = await st(); await how[id](c); await w(600); const b = await st(); const v = await p.evaluate((i) => JSON.stringify(window.S[i])?.slice(0, 50), id); console.log(at, id, a, '->', b, v, /true/.test(b) ? '<<<<<<' : '') } catch (e) { console.log(at, id, 'BROKE', e.message.split('\n').slice(0, 6).join(' ').slice(0, 400)) }
  }
  await p.context().close()
 }
}
