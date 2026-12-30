module.exports = async ({ open, ok, settle }) => {
  const st = (p) => p.evaluate(() => ({ t: window.tab, all: window.tabs?.map((t) => t.value).join(), dom: [...document.querySelectorAll('[role=tab]')].map((e) => { const r = e.getBoundingClientRect(); return `${e.textContent}${e.ariaSelected === 'true' ? '*' : ''}@${Math.round(r.x)}+${Math.round(r.width)}` }).join(' '), foc: document.activeElement.textContent.slice(0, 20) || document.activeElement.ariaLabel }))
  for (const o of [{ nogl: true }, { nogl: true, touch: true, width: 390 }]) {
    const p = await open('tabs/Desk', o); const hit = (l) => (o.touch ? l.tap() : l.click())
    for (const i of [3, 5, 6, 7, 8]) { await hit(p.getByRole('button', { name: `Open ${i}`, exact: true })); await settle(p, 350); await hit(p.getByRole('tab', { name: 'Inbox' })); await settle(p, 350) }
    console.log(await st(p))
    await hit(p.getByRole('button', { name: 'Open 7', exact: true })); await settle(p, 700); let s = await st(p); console.log(s)
    ok('the chosen is in sight', await p.evaluate(() => { const l = document.querySelector('[role=tablist]').getBoundingClientRect(), t = document.querySelector('[aria-selected=true]').getBoundingClientRect(); return t.left >= l.left - 1 && t.right <= l.right + 1 }))
    await p.getByLabel('Note Chat 7').fill('hello'); await hit(p.getByRole('tab', { name: 'Inbox' })); await settle(p, 300); await hit(p.getByRole('button', { name: 'Open 7', exact: true })); await settle(p, 500); ok('note kept', await p.getByLabel('Note Chat 7').inputValue() === 'hello')
    // refused by promise false on t1
    if (!o.touch) { await p.locator('[data-sortable-row=t1]').hover(); await p.locator('[data-sortable-row=t1] button').click(); await settle(p, 300); ok('t1 stays', (await st(p)).all.includes('t1')) }
    // new data under the hand
    const a = await p.locator('[data-sortable-row=t6]').boundingBox(); if (!o.touch) { await p.mouse.move(a.x + 20, a.y + 10); await p.mouse.down(); await p.mouse.move(a.x - 150, a.y + 12, { steps: 8 }); await p.evaluate(() => window.setTabs((x) => [...x, { value: 'late', label: 'Late' }])); await settle(p, 300); await p.mouse.move(a.x - 180, a.y + 12, { steps: 4 }); await p.mouse.up(); await settle(p, 800); console.log('after drag', await st(p)) }
    await p.evaluate(() => window.setTabs((x) => x.filter((t) => t.pinned))); await settle(p, 300); console.log('gone', await st(p)); await p.evaluate(() => window.setTab('inbox')); await settle(p, 200)
    console.log(await p.evaluate(() => window.said.slice(-4))); await p.done()
  }
  const p = await open('tabs/Two', { nogl: true }); await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 600)
  const r = p.getByRole('dialog'); await r.getByRole('tab', { name: 'Chat 2' }).click(); await settle(p, 200); ok('panel in dialog', await r.getByText('One').count() === 1)
  await p.keyboard.press('Delete'); await settle(p, 300); await p.keyboard.press('End'); await p.keyboard.press('Shift+ArrowLeft'); await settle(p, 300); console.log(await st(p)); await p.keyboard.press('Escape'); await settle(p, 500); ok('shut', await p.getByRole('dialog').count() === 0); console.log(await st(p)); await p.done()
}
