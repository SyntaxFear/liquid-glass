module.exports = async ({ open, ok }) => {
  for (const th of ['light', 'dark']) {
    const p = await open('demos/Dialog/page-header-basic', { theme: th, width: 390, height: 780, wait: 1200 })
    await p.evaluate(() => { const b = [...document.querySelectorAll('[role=dialog] *')].find((e) => e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)); b.scrollTop = 260 }); await p.waitForTimeout(2500)
    await p.screenshot({ path: __dirname + `/s-head-${th}.png` }); await p.done()
  }
}
