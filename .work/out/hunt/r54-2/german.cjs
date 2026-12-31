// a German shop: what is heard as the lists of the address change
module.exports = async ({ open, ok, settle }) => {
  const p = await open('german/German', { nogl: true, lang: 'de', quiet: true }), heard = () => p.evaluate(() => [...document.querySelectorAll('[role=status],[aria-live=polite]')].map((e) => e.textContent.trim()).filter(Boolean).join(' | '))
  for (const [n, t] of [['Straße', '1 mil'], ['Land', 'deu'], ['Staat', 'col']]) { const c = p.getByRole('combobox', { name: n }); await c.click(); await c.press('Control+a'); await c.pressSequentially(t, { delay: 40 }); await settle(p, 1200); const h = await heard(); ok(`${n}: heard in German`, /Treffer/.test(h) && !/result/.test(h), h); await p.keyboard.press('Escape'); await settle(p, 400) }
  await p.done() }
