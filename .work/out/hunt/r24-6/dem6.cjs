const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const o of [{ theme: 'dark' }, { phone: true, nogl: true }]) {
    const p = await open('glass-icon-picker-basic', o), b = p.getByRole('button', { name: /^Icon of/ }), dlg = p.getByRole('dialog')
    for (const q of ['sea', 'zzz', 'game']) { o.phone ? await b.tap() : await b.click(); await dlg.waitFor(); await p.waitForTimeout(900); const s = dlg.locator('input').first(); await s.fill(q); await p.waitForTimeout(500); if (q === 'zzz') console.log((await dlg.innerText()).slice(0, 80)); await p.keyboard.press('Enter'); await p.waitForTimeout(900); let n = 0; while (await dlg.count() && n < 4) { await p.keyboard.press('Escape'); n++; await p.waitForTimeout(900) } console.log(q, 'escapes', n, await b.getAttribute('aria-label')); ok(await p.evaluate(() => /^Icon of/.test(document.activeElement.getAttribute('aria-label'))), 'focus back') }
    await p.context().close()
  }
  for (const o of [{}, { phone: true, nogl: true }]) {
    const p = await open('glass-icon-picker-panel', o), s = p.locator('input').first()
    const pressed = () => p.locator('[aria-pressed=true],[aria-selected=true],[aria-checked=true]').evaluateAll((a) => a.map((x) => x.getAttribute('aria-label')))
    console.log(await pressed()); for (const name of [/^rocket$/i, /^music note$/i]) { const c = p.getByLabel(name).last(); o.phone ? await c.tap() : await c.click(); await p.waitForTimeout(500); console.log(await pressed()) }
    await s.fill('mo'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(500); console.log('mo', await pressed()); await s.fill(''); await p.waitForTimeout(400); await p.screenshot({ path: `${D}/r${o.phone ? 1 : 0}.png` }); await p.context().close()
  }
}
