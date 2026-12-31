module.exports = async ({ open, ok, settle }) => {
  const slug = process.env.SLUG, S = slug[0].toUpperCase() + slug.slice(1)
  for (const [dir, w] of [['ltr', 1100], ['rtl', 390]]) { const p = await open(`${slug}/${S}`, { nogl: true, dir, width: w }); const b = p.getByRole('button'), press = async (l) => { try { await l.click({ timeout: 1500 }); await settle(p, 500) } catch {} }
    if (slug === 'trip') await press(p.getByRole('button', { name: /School/ })), await settle(p, 700)
    const names = { trip: ['Seat', 'Purse', 'Pack', 'Last year'], sky: ['Bag', 'Switch to dark'], desk: ['Work out'], radio: ['On air', 'Order', 'Mail', 'More'] }[slug]
    for (const n of names) { await press(p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).or(p.getByRole('button', { name: n })).first()); for (let i = 0; i < 4; i++) await press(p.locator('main button:visible').nth(i * 3)); await p.keyboard.press('Escape'); await settle(p, 400) }
    const v = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); console.log(slug, dir, v); await p.screenshot({ path: `${__dirname}/pic/dev-${slug}-${dir}.png` }); await p.evaluate(() => mount(false)); await settle(p, 400); await p.evaluate(() => mount(true)); await settle(p, 500); await p.done() }
}
