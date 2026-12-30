// the glass near the paper, as the paper has gone
module.exports = async ({ open, ok, settle }) => {
  for (const theme of ['dark', 'light']) {
    const p = await open('cf/Conf', { theme, width: 700, height: 500, wait: 100 })
    for (const s of [1, 4, 8, 14]) { await p.waitForFunction((t) => performance.now() > t, s * 1000 + 1500, { timeout: 30000 }); console.log(theme, s, await p.evaluate(() => [window.ended ?? 0, !!document.querySelector('[data-glass-confetti]')])); await p.screenshot({ path: `/tmp/r32-3/cf-${theme}-${String(s).padStart(2, '0')}.png`, clip: { x: 0, y: 0, width: 420, height: 230 } }) }
    await p.done()
  }
}
