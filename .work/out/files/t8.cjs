module.exports = async ({ open, ok }) => {
  await Promise.all([(async () => {
    const p = await open('glass-filters-fields', { height: 900 }); const d = p.getByRole('dialog'); const add = async (n) => { await p.getByRole('button', { name: 'Filter', exact: true }).click(); await p.waitForTimeout(500); await p.getByRole('menuitem', { name: n }).click(); await d.waitFor(); await p.waitForTimeout(2500) }
    await add('From'); const m = await d.locator('label').evaluate((e) => ({ h: e.offsetHeight, w: getComputedStyle(e.querySelector('svg')).width })); ok('search 40, icon 14', m.h === 40 && m.w === '14px', JSON.stringify(m)); await p.screenshot({ path: __dirname + '/f-search.png' })
    await p.keyboard.press('Escape'); await d.waitFor({ state: 'detached' }); await add('Stays'); await p.keyboard.type('3'); const n = d.locator('input[aria-label^="Stays"]'); ok('number typed', /3/.test(await n.inputValue()), await n.inputValue()); await p.screenshot({ path: __dirname + '/f-number.png' }); await p.keyboard.press('Enter'); await d.waitFor({ state: 'detached' }); ok('told', await p.getByRole('toolbar', { name: 'Filters' }).getByText(/3 days/).count() === 1); await p.context().close()
  })(), (async () => {
    const p = await open('glass-color-picker-basic'); await p.getByRole('button', { name: /6155F5/ }).click(); await p.waitForFunction(() => { const a = [...document.querySelectorAll('[role=dialog] [data-glass-part]')]; return a.length === 3 && a.every((e) => getComputedStyle(e).opacity === '1') }).catch(() => {})
    const m = await p.getByRole('dialog').locator('[data-glass-part]').evaluateAll((a) => a.map((e) => [getComputedStyle(e).opacity, e.closest('[data-glass-item]')?.outerHTML.slice(0, 80) ?? null])); ok('colour parts', m.length === 3 && m.every(([o, i]) => o === '1' && !i), JSON.stringify(m)); await p.context().close()
  })()])
}
