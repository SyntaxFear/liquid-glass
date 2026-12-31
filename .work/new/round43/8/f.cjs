module.exports = async ({ open, ok, settle }) => { for (const s of ['Auto', 'Plain']) { const p = await open('f/' + s, { nogl: true, quiet: true })
  const at = () => p.evaluate(() => document.activeElement?.id || document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName)
  for (const [b, how] of [['one', 'key'], ['two', 'key'], ['one', 'click'], ['two', 'click']]) {
    if (how === 'key') { await p.focus('#' + b); await p.keyboard.press('Enter') } else await p.click('#' + b)
    await settle(p, 700); await p.click('#in'); await settle(p, 700); const deep = await at(); await p.keyboard.press('Escape'); await settle(p, 700); const mid = await at(); await p.keyboard.press('Escape'); await settle(p, 700)
    ok(`${s} ${b} ${how}`, mid === 'in' && await at() === b, `${deep} > ${mid} > ${await at()}`) }
  await p.done() } }
