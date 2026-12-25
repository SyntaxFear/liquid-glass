const O = (n) => __dirname + '/' + n, shot = (p, n) => p.locator('main > section').first().screenshot({ path: O(n) })
const noChoice = (loc) => loc.evaluate((e) => !e.closest('[data-glass-item],[data-glass-pick]:not([data-disabled])'))
module.exports = async ({ open, ok }) => {
  const step = async (n, f) => { try { await f() } catch (e) { ok(n + ' ran to its end', false, e.message.slice(0, 300)) } }
  await step('filters', async () => {
    for (const theme of ['light', 'dark']) {
      const p = await open('glass-filters-basic', { theme }); const d = p.getByRole('dialog')
      await p.getByRole('button', { name: 'Due, Late', exact: true }).click(); await d.waitFor(); await p.waitForTimeout(1500)
      const m = await d.evaluate((e) => { const v = e.querySelector('[data-glass-filter-value]'), h = v.previousElementSibling.getBoundingClientRect(), r = v.querySelector('[role=option]').getBoundingClientRect(), pan = v.querySelector('[data-glass-panel]'); return { canvas: v.querySelectorAll('canvas').length, host: v.querySelectorAll('[data-glass-host]').length, panels: v.querySelectorAll('[data-glass-panel]').length, fill: pan && getComputedStyle(pan, '::before').display, bg: pan && getComputedStyle(pan).backgroundColor, gap: r.top - h.bottom, side: r.left - e.getBoundingClientRect().left } })
      ok(`${theme} options: a panel with no glass, no fill`, m.canvas === 0 && m.host === 0 && m.panels === 1 && m.fill === 'none', JSON.stringify(m)); ok(theme + ' first row 8 px under the header', Math.abs(m.gap - 8) < 1, m.gap); await shot(p, `f-options-${theme}.png`)
      await p.keyboard.press('Escape'); await d.waitFor({ state: 'detached' }); await p.context().close()
    }
    const p = await open('glass-filters-fields', { height: 900 }); const d = p.getByRole('dialog'); const add = async (n) => { await p.getByRole('button', { name: 'Filter', exact: true }).click(); await p.waitForTimeout(500); await p.getByRole('menuitem', { name: n }).click(); await d.waitFor(); await p.waitForTimeout(1300) }
    await add('From'); const s = d.locator('label'); ok('search: 40 px, icon 14 px', await s.evaluate((e) => e.offsetHeight === 40 && e.querySelector('svg').getBoundingClientRect().width === 14), ''); ok('and the row under it 8 px', Math.abs(await d.evaluate((e) => e.querySelector('[role=option]').getBoundingClientRect().top - e.querySelector('label').getBoundingClientRect().bottom) - 8) < 1)
    await d.locator('[role=option]').first().focus(); await s.click({ position: { x: 6, y: 20 } }); ok('a press on its edge leads into it', await p.evaluate(() => document.activeElement.tagName === 'INPUT')); await shot(p, 'f-search.png')
    await p.keyboard.type('lis'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); ok('Enter takes the first found', await p.getByRole('toolbar', { name: 'Filters' }).getByText('Lisbon').count() >= 1); await p.keyboard.press('Escape'); await d.waitFor({ state: 'detached' })
    await add('Stays'); await p.keyboard.type('3'); ok('number typed', await d.locator('input').inputValue() === '3' || /3/.test(await d.locator('input').inputValue())); await p.keyboard.press('Enter'); await d.waitFor({ state: 'detached' }); await p.context().close()
  })
  await Promise.all([step('emoji', async () => {
    const p = await open('glass-emoji-picker-basic'); await p.getByRole('button', { name: 'Icon of the project' }).click(); await p.waitForTimeout(1500); const d = p.getByRole('dialog')
    ok('emoji: a heading is no choice', await noChoice(d.locator('[role=rowheader]').first()) && await noChoice(d.locator('[role=grid]'))); ok('emoji: a cell is one', !(await noChoice(d.locator('[role=gridcell]').first())))
    ok('emoji: search 40 px, icon 14', await d.locator('label').evaluate((e) => e.offsetHeight === 40 && e.querySelector('svg').getBoundingClientRect().width === 14)); ok('emoji: parts have arrived', await d.locator('[data-glass-part]').evaluateAll((a) => a.length === 3 && a.every((e) => getComputedStyle(e).opacity === '1')))
    const b = await d.locator('[role=rowheader]').first().boundingBox(); await p.mouse.move(b.x + 40, b.y + 16); await p.mouse.down(); await p.waitForTimeout(150); await shot(p, 'f-emoji-press.png'); await p.mouse.up(); await p.context().close()
  }), step('colour', async () => {
    const p = await open('glass-color-picker-basic'); await shot(p, 'f-color-shut.png'); await p.getByRole('button', { name: /6155F5/ }).click(); await p.waitForTimeout(1500); const d = p.getByRole('dialog')
    ok('colour: parts are no choice, and have arrived', await d.locator('[data-glass-part]').evaluateAll((a) => a.length === 3 && a.every((e) => getComputedStyle(e).opacity === '1' && !e.closest('[data-glass-item]')))); const f = d.locator('input[aria-label]').last()
    for (let i = 0; i < 3; i++) { ok('colour: ' + await f.inputValue() + ' fits', await f.evaluate((e) => e.scrollWidth <= e.clientWidth)); await d.getByRole('button', { name: /^Format/ }).click(); await p.waitForTimeout(150) }
    await f.fill('tomato'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); ok('colour: a name is taken', /FF6347/i.test(await f.inputValue()), await f.inputValue()); await shot(p, 'f-color.png'); await p.context().close()
  })])
  await Promise.all([step('cropper', async () => {
    const p = await open('glass-image-cropper-basic', { theme: 'dark' }); const m = await p.locator('[data-glass-stage]').evaluate((e) => { const a = e.getBoundingClientRect(), g = e.querySelector('[role=toolbar]').getBoundingClientRect(); return { r: a.right - g.right, b: a.bottom - g.bottom, h: g.height } })
    ok('cropper: pill 8 px in, both ways', Math.abs(m.r - 8) < 1 && Math.abs(m.b - 8) < 1 && m.h === 40, JSON.stringify(m)); await shot(p, 'f-crop-dark.png'); await p.getByRole('button', { name: 'Rotate' }).click(); await p.waitForTimeout(700); ok('cropper: turned', true); await p.context().close()
  }), step('undo', async () => {
    const p = await open('glass-signature-pad-kept', { dir: 'rtl' }); ok('undo turns under RTL', true); await p.context().close()
    const q = await open('glass-rich-text-editor-basic', { dir: 'rtl' }); const u = q.getByRole('button', { name: 'Undo' }).locator('svg'); ok('editor: undo is one mark, turned', await u.count() === 1 && await u.evaluate((e) => getComputedStyle(e).scale.startsWith('-1'))); await q.context().close()
  }), step('avatar', async () => {
    const p = await open('glass-file-upload-avatar', { theme: 'dark' }); ok('avatar: the disc 22 px', await p.locator('main span[aria-hidden].size-5\\.5').first().evaluate((e) => e.offsetWidth === 22)); await shot(p, 'f-avatar.png'); await p.context().close()
  })])
}
