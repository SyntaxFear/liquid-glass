module.exports = async ({ open, ok }) => {
  for (const th of ['light', 'dark']) {
    const p = await open('demos/Dialog/cascader-folders', { theme: th, width: 390, height: 780, wait: 1200 })
    await p.locator('[role=dialog] button[aria-haspopup]').first().click(); await p.waitForTimeout(700)
    console.log(th, JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('[role=option]')].map((e) => { const r = e.getBoundingClientRect(); return [e.textContent.trim(), r.left | 0, r.top | 0, r.right | 0] }))))
    await p.screenshot({ path: __dirname + `/s-casc-${th}.png` }); await p.done()
    const q = await open('demos/Dialog/shortcut-recorder-settings', { theme: th, width: 390, height: 780, wait: 1200 })
    await q.locator('[role=dialog] button', { hasText: 'None' }).first().click({ timeout: 5000 }).catch((e) => console.log(e.message.slice(0, 200))); await q.waitForTimeout(500)
    await q.keyboard.down('Alt'); await q.waitForTimeout(150); await q.screenshot({ path: __dirname + `/s-rec-${th}.png` }); await q.keyboard.press('KeyJ'); await q.keyboard.up('Alt'); await q.waitForTimeout(200)
    console.log((await q.locator('[role=dialog]').innerText()).replace(/\n/g, '|')); await q.done()
  }
}
