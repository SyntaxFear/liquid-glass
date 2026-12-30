module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Json', 'JsonOwn']) {
    const p = await open('five/' + s, { nogl: true }); const rows = () => p.evaluate(() => [...document.querySelectorAll('[role=treeitem]')].map((e) => e.getAttribute('data-json-path') + (e.getAttribute('aria-expanded') === 'true' ? '▾' : e.getAttribute('aria-expanded') === 'false' ? '▸' : '')).join(' '))
    const press = async (path) => { await p.locator(`[data-json-path="${path}"]`).click({ position: { x: 60, y: 10 } }); await settle(p, 450) }
    console.log(s, 'at first', await rows()); await p.getByPlaceholder('Find').fill('lamp'); await settle(p, 500); console.log('  lamp:', await rows())
    for (const path of ['/lamp', '/lamp/x', '/lamp/x', '/lamp', '/items/0', '/items/0', '/items', '/items']) { if (!(await p.locator(`[data-json-path="${path}"]`).count())) { console.log('  no', path); continue } await press(path); console.log('  press', path, '→', await rows()) }
    await p.locator('[data-json-path="/items"]').focus().catch(() => {}); await p.keyboard.press('*'); await settle(p, 450); console.log('  *', await rows()); await p.getByPlaceholder('Find').fill(''); await settle(p, 500); console.log('  emptied', await rows()); await p.done()
  }
  for (const width of [390, 700]) for (const al of ['start', 'center', 'end']) for (const c of ['', 'w-80', 'w-full', 'sm:w-96', 'w-[30rem]', 'max-w-sm', 'w-fit']) { const p = await open('five/Cookie', { nogl: true, width, wait: 700, in: 'Page&al=' + al + '&c=' + encodeURIComponent(c) }); const r = await p.getByRole('dialog').evaluate((e) => { const r = e.getBoundingClientRect(); return [r.left, r.right, r.width, innerHeight - r.bottom].map(Math.round) }); ok(`${width} ${al} "${c}" in the window`, r[0] >= 0 && r[1] <= width, r.join()); await p.done() }
}
