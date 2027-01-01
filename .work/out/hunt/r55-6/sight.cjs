module.exports = async ({ open, settle, ok }) => {
  const seen = (p) => p.evaluate(() => { const tab = document.querySelector('[role=tab][aria-selected=true]'), t = tab.closest('[data-sortable-row]').getBoundingClientRect(), b = document.querySelector('[role=tablist]').getBoundingClientRect(); return { n: tab.textContent, out: Math.round(Math.max(b.left - t.left, t.right - b.right)), w: Math.round(t.width) } })
  for (const scene of ['Row', 'Own']) for (const dir of ['ltr', 'rtl']) for (const width of [900, 390]) {
    const p = await open('sight/' + scene, { nogl: true, width, dir, touch: width < 500 }), w = `${scene} ${dir} ${width}`
    const t = async (n, f) => { await f(); await settle(p, 1000); const s = await seen(p); ok(`${w}: ${n}`, s.out <= 1, `${s.n} ${s.out} of ${s.w} px out`) }
    const k = (...x) => async () => { for (const y of x) { await p.keyboard.press(y); await settle(p, 400) } }
    await p.getByRole('tab').first().focus()
    await t('End', k('End')); await t('Home', k('Home')); await t('right x5', k('ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight')); await t('Delete in the middle', k('Delete')); await t('End after it', k('End')); await t('Delete the last', k('Delete')); await t('Home', k('Home')); await t('Delete the first', k('Delete')); await t('End', k('End'))
    if (scene === 'Row') { await t('plus', () => p.getByRole('button', { name: 'New tab' }).click()); await t('plus', () => p.getByRole('button', { name: 'New tab' }).click()) }
    const cross = () => p.locator('[data-sortable-row]:has([aria-selected=true]) [aria-hidden=true][tabindex="-1"]').last().click()
    await t('cross', cross); await t('cross', cross); await p.mouse.move(400, 600); await t('mouse away', async () => {})
    await p.done()
  }
}
