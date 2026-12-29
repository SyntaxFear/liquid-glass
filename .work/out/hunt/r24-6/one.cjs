const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const said = (p) => p.evaluate(() => JSON.stringify(window.said ?? []))
  const only = process.env.ONLY
  if (!only || only === 'grad') {
  let p = await open('one/GradDialog', { width: 1000, height: 800 })
  await p.getByRole('button', { name: 'Edit cover' }).click(); await settle(p, 900)
  await p.getByRole('button', { name: /Linear/ }).click(); await settle(p, 1000)
  const bar = await p.getByRole('slider', { name: 'Color stop 1' }).evaluate((e) => { const r = e.parentElement.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
  await p.mouse.click(bar.x + bar.w / 2, bar.y + 20); await settle(p, 300)
  await p.mouse.move(bar.x + bar.w / 2, bar.y + 20); await p.mouse.down(); await p.mouse.move(bar.x + bar.w * .8, bar.y + 40, { steps: 8 }); await settle(p, 200); await p.screenshot({ path: D + '/grad1.png' }); await p.mouse.up(); await settle(p, 200)
  const hex = p.getByRole('dialog').last().locator('input'); console.log('inputs', await hex.evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') + '=' + e.value)))
  await p.getByRole('button', { name: /^Type/ }).click(); await settle(p, 200); await p.getByRole('button', { name: /^Type/ }).click(); await settle(p, 300)
  await p.screenshot({ path: D + '/grad2.png' })
  await p.keyboard.press('Escape'); await settle(p, 700); ok('Escape shuts the pane only', await p.getByRole('dialog').count() === 1, await p.getByRole('dialog').count())
  await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 1500)
  console.log(await said(p)); ok('saved', (await p.locator('[data-cover]').getAttribute('data-cover')).startsWith('conic'), await p.locator('[data-cover]').getAttribute('data-cover'))
  await p.screenshot({ path: D + '/grad3.png' }); await p.done()
  p = await open('one/GradServer', { nogl: true, width: 390, touch: true, height: 800 })
  const b2 = await p.getByRole('slider', { name: 'Color stop 1' }).evaluate((e) => { const r = e.parentElement.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
  await p.touchscreen.tap(b2.x + b2.w / 2, b2.y + 20); await p.touchscreen.tap(b2.x + b2.w * .75, b2.y + 20); await p.getByRole('button', { name: 'Remove this color' }).tap(); await settle(p, 700)
  console.log(await said(p), await p.locator('[data-v]').getAttribute('data-v')); ok('3 stops', await p.getByRole('slider', { name: /Color stop/ }).count() === 3)
  await p.screenshot({ path: D + '/grad4.png' }); await p.done()
  p = await open('one/GradRows', { nogl: true, theme: 'dark' })
  await p.getByRole('button', { name: /Theme 2/ }).click(); await settle(p, 600); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Delete'); await settle(p, 200)
  await p.screenshot({ path: D + '/grad5.png' }); await p.keyboard.press('Escape'); await settle(p, 500); await p.getByRole('button', { name: 'Remove 1' }).click(); await settle(p, 300)
  console.log(await p.locator('[data-row]').evaluateAll((a) => a.map((e) => e.dataset.row + ' | ' + e.innerText))); await p.done()
  }
  if (!only || only === 'mas') {
  const gaps = (p) => p.locator('[data-masonry-grid]').evaluate((g) => { const items = [...g.children].map((e) => { const r = e.getBoundingClientRect(); return { id: e.dataset.id ?? e.textContent, x: Math.round(r.x), y: Math.round(r.y), b: Math.round(r.bottom) } }); const cols = {}; for (const i of items) (cols[i.x] ??= []).push(i); let worst = 0; for (const c of Object.values(cols)) { c.sort((a, b) => a.y - b.y); for (let i = 1; i < c.length; i++) worst = Math.max(worst, Math.abs(c[i].y - c[i - 1].b - parseFloat(getComputedStyle(g).rowGap))) } return { cols: Object.values(cols).map((c) => c.map((i) => i.id).join(' ')), worst, ends: Object.values(cols).map((c) => c.at(-1).b) } })
  let p = await open('one/MasNotes', { width: 1000, height: 800 })
  console.log(JSON.stringify(await gaps(p))); await p.screenshot({ path: D + '/mas1.png' })
  for (const b of ['Tag 1', 'Tag -1', 'Add', 'Add']) { await p.getByRole('button', { name: b, exact: true }).click(); await settle(p, 100) } await settle(p, 300)
  let g = await gaps(p); ok('added: new ones first', /^101/.test(g.cols[0]) && g.worst < 2, JSON.stringify(g))
  await p.locator('[data-id="6"] button').nth(0).click(); await settle(p, 200); await p.locator('[data-id="5"] button').nth(1).click(); await settle(p, 300); g = await gaps(p); ok('pinned: stands first', /^5/.test(g.cols[0]) && g.worst < 2, JSON.stringify(g)); await p.screenshot({ path: D + '/mas2.png' })
  await p.locator('[data-id="3"] button').nth(2).click(); await p.mouse.move(5, 5); await settle(p, 300); console.log(JSON.stringify(await gaps(p)))
  await p.setViewportSize({ width: 390, height: 800 }); await settle(p, 400); g = await gaps(p); ok('a phone', g.cols.length === 1 && g.worst < 2, JSON.stringify(g)); await p.setViewportSize({ width: 1000, height: 800 }); await settle(p, 400); g = await gaps(p); ok('wide again', g.cols.length === 4 && g.worst < 2, JSON.stringify(g)); await p.done()
  p = await open('one/MasDialog', { nogl: true }); await p.getByRole('button', { name: 'Photos' }).click(); await settle(p, 900); g = await gaps(p); ok('dialog', g.worst < 2, JSON.stringify(g)); await p.screenshot({ path: D + '/mas3.png' }); await p.done()
  }
  if (!only || only === 'cas') {
  let p = await open('one/CasForm', { nogl: true, width: 1000, height: 800 })
  await p.getByRole('button', { name: 'New product' }).click(); await settle(p, 900)
  await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 400); ok('required holds it', !(await said(p)).includes('sent'), await said(p)); await p.screenshot({ path: D + '/cas1.png' })
  const field = p.getByRole('button', { name: /Category/ })
  if (!await p.getByRole('listbox').count()) await field.click(); await settle(p, 700)
  await p.getByRole('option', { name: 'Tech' }).click(); await settle(p, 100); await p.getByRole('option', { name: 'Home' }).click(); await p.getByRole('option', { name: 'Garden' }).click(); await settle(p, 500); await p.screenshot({ path: D + '/cas2.png' })
  await p.getByRole('option', { name: 'Kitchen' }).click(); await p.getByRole('option', { name: 'Knives' }).click(); await settle(p, 700)
  await p.getByRole('textbox', { name: 'Name' }).fill('Bread knife'); await p.keyboard.press('Enter'); await settle(p, 600); console.log(await said(p))
  await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); await p.screenshot({ path: D + '/cas3.png' }); console.log(await field.innerText()); await p.done()
  p = await open('one/CasFetch', { nogl: true, width: 390, touch: true, height: 760 })
  const t = p.getByRole('button', { name: /Folder/ }); console.log(await t.innerText()); await t.tap(); await settle(p, 1600); await p.screenshot({ path: D + '/cas4.png' }); console.log(await said(p))
  await p.getByRole('option', { name: 'Contracts' }).tap(); await settle(p, 1500); console.log(await p.locator('[data-v]').innerText(), await p.getByRole('listbox').count())
  if (!await p.getByRole('listbox').count()) { await t.tap(); await settle(p, 900) }
  await p.screenshot({ path: D + '/cas5.png' }); await p.getByPlaceholder('Search').fill('pho'); await settle(p, 400); await p.screenshot({ path: D + '/cas6.png' }); await p.getByRole('option').first().tap(); await settle(p, 700); console.log(await p.locator('[data-v]').innerText()); await p.done()
  }
}
