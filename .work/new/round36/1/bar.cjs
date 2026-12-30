module.exports = async ({ open, ok, settle }) => {
  const p = await open('bar/Over', { nogl: true, width: 900, height: 740, quiet: true }); p.setDefaultTimeout(4000)
  for (const n of ['lang', 'icon', 'menu', 'drop', 'pop', 'select', 'dialog', 'sheet', 'hover', 'date', 'month', 'time', 'combo', 'color']) {
    await p.evaluate((n) => { window.pick(n); window.hits = [] }, n); await settle(p, 500)
    const b = p.locator('.pointer-events-none .pointer-events-auto, .pointer-events-none button').first(); let at
    try { const el = p.locator('.pointer-events-auto').first(); if (n === 'hover') await el.hover(); else if (n === 'combo') await p.locator('input').first().click(); else if (n === 'month' || n === 'date' || n === 'time') await p.locator('.pointer-events-none button').last().click(); else if (await el.evaluate((e) => e.tagName === 'BUTTON')) await el.click(); else await p.locator('.pointer-events-none button').first().click() } catch (e) { console.log(n, 'trigger', e.message.slice(0, 150)) }
    await settle(p, 1200)
    at = await p.evaluate(() => { const all = [...document.querySelectorAll('[role=menuitem],[role=menuitemradio]:last-child,[role=gridcell]:not([aria-disabled=true]) button:not(:disabled),[role=gridcell]:not([aria-disabled=true]),[role=option],[role=dialog] button,[data-slot*=content] button,button')].filter((e) => { const p = e.closest('[popover],[role=dialog],[role=menu],[role=listbox],[data-slot=hover-card-content]'); return p && e.getBoundingClientRect().width > 5 && e.getBoundingClientRect().bottom < innerHeight - 20 && e.getBoundingClientRect().top > 0 }); const e = all.find((e) => /One|Deutsch|^02:00/.test(e.textContent)) ?? all[Math.floor(all.length / 2)]; if (!e) return null; const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { x: r.x + r.width / 2, y: r.y + r.height / 2, can: e.contains(h) || (h && h.contains(e) && h.closest('[popover],[role=dialog]') !== null), pe: getComputedStyle(e).pointerEvents } })
    if (at) await p.mouse.click(at.x, at.y); await settle(p, 500); const hits = await p.evaluate(() => window.hits)
    ok(`${n}: opened over a map from a bar that lets presses through, what it holds is pressed`, !!at && at.can && !hits.includes('MAP'), JSON.stringify([at, hits])); await p.keyboard.press('Escape'); await settle(p, 500)
  }
  await p.done()
}
