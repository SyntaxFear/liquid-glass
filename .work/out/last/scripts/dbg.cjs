module.exports = async ({ open, ok }) => {
  for (const o of [{}, { phone: true }, { reduced: true }]) { const p = await open('glass-table-of-contents-pill', { width: 900, ...o }); await p.locator('nav button').first().click()
  const read = () => p.evaluate(() => { const v = document.querySelector('[role=dialog] [data-slot=scroll-area-viewport]'); if (!v) return null; const r = v.parentElement, b = r.querySelector('[data-slot=scroll-area-scrollbar]'); const a = Object.fromEntries([...r.attributes].filter((x) => x.name.startsWith('data-')).map((x) => [x.name, x.value])); return { c: v.clientHeight, s: v.scrollHeight, child: v.firstElementChild.offsetHeight, after: r.style.getPropertyValue('--scroll-area-overflow-y-end'), op: b && getComputedStyle(b).opacity, bar: b?.style.cssText, vis: b?.hasAttribute('data-visible'), a: JSON.stringify(a), rh: r.offsetHeight, top: v.scrollTop } })
  for (const t of [20, 100, 200, 500, 1500, 1500]) { await p.waitForTimeout(t); console.log(JSON.stringify(await read())) } 
  await p.context().close() }
}
