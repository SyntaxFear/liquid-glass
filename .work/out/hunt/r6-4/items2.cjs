module.exports = async ({ open, ok }) => {
  const st = (p) => p.evaluate(() => ({ v: document.querySelector('input').value, g: [...document.querySelectorAll('[data-g]')].map((g) => [...g.children].map((r) => r.dataset.id + (r.inert ? '*' : ''))) }))
  for (const how of ['fill', 'type']) for (const del of [true, false]) {
    const p = await open('mail', { nogl: true })
    if (how === 'fill') await p.fill('input', 'k'); else { await p.click('input'); await p.keyboard.type('k') }
    await p.waitForTimeout(400); console.log(how, del, JSON.stringify(await st(p)))
    if (del) { await p.click(`[data-id="Kwame"] [data-glass-item-more]`); await p.waitForTimeout(350); await p.getByRole('menuitem', { name: 'Archive', exact: true }).click(); await p.waitForTimeout(900) }
    if (how === 'fill') await p.fill('input', ''); else { await p.click('input'); await p.keyboard.press('Backspace') }
    await p.waitForTimeout(500); console.log('   off', JSON.stringify(await st(p)))
  }
}
