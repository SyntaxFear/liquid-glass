module.exports = async ({ open, ok, settle }) => {
  const N = { nogl: true }, tag = process.env.PATCH ? 'after' : 'before'
  let p = await open('five/Up', N)
  for (const n of ['ed', 'inp', 'ta']) { const f = p.locator(`textarea[aria-label=${n}],input[aria-label=${n}]`); await f.focus(); await f.evaluate((e) => e.setSelectionRange(2, 2)); await p.keyboard.type('zz', { delay: 60 }); await settle(p, 100); const v = await f.inputValue(); if (n === 'ed') ok('editor: typed where the caret is', v === 'ABZZCD', v); else console.log(n, v) }
  await p.done()
  p = await open('five/Sync', { ...N, quiet: true, timeout: 5000 }).catch((e) => (ok('cascader: the page stands', false, e.message.slice(0, 100)), null))
  if (p) { ok('cascader: field there', (await p.locator('[data-cascader-field]').count()) === 1); await p.done() }
  p = await open('five/Fun', N); await p.locator('[aria-label=F]').first().focus(); await p.keyboard.press('End'); await settle(p, 300); await p.evaluate(() => n(2)); await settle(p, 500); console.log('funnel', JSON.stringify(await p.evaluate(() => L))); await p.done()
  for (const [theme, nogl] of [['light', false], ['dark', false]]) {
    p = await open('five/Form', { nogl, theme, width: 420, height: 420, shape: 2 }); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 1200)
    const m = await p.locator('[role=listbox] [data-wheel-window]').evaluate((l) => [getComputedStyle(l).opacity, getComputedStyle(l.previousElementSibling).maskImage])
    ok(`wheel ${theme}: one entry in the band when it is asked for`, m[0] === '0' || /50%/.test(m[1]), JSON.stringify(m))
    await p.screenshot({ path: `${__dirname}/w-${tag}-${theme}.png` }); await p.done()
  }
}
