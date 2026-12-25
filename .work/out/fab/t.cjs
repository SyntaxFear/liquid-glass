module.exports = async ({ open }) => {
  const p = await open('glass-floating-action-button-basic', { width: 600, height: 560 })
  const b = p.locator('button').last(); const px = async (n) => { const f = await p.screenshot({ path: `/home/user/liquid-glass/.work/out/fab/${n}.png` }) }
  await px('0'); await b.click(); for (const s of [1, 4, 8, 14]) { await p.waitForTimeout(s === 1 ? 1000 : 4000); await px('open' + s) }
  await p.mouse.move(5, 5); await p.waitForTimeout(3000); await px('away')
}
