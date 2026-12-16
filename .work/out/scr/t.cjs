module.exports = async ({ open, ok }) => {
  for (const [d, act] of [['glass-video-player-basic'], ['glass-chart-basic'], ['glass-sortable-list-basic'], ['glass-listbox-basic'], ['glass-event-calendar-basic'], ['glass-data-table-basic'], ['glass-scroll-area-basic']]) {
    const p = await open(d, { width: 900, height: 700 }); await p.waitForTimeout(1500)
    const c = await p.evaluate(() => [...document.querySelectorAll('[data-glass-host]')].length)
    await p.mouse.move(420, 330); await p.waitForTimeout(500); await p.mouse.wheel(0, 120); await p.waitForTimeout(1200)
    await p.screenshot({ path: `/home/user/liquid-glass/.work/out/scr/${process.argv[2]}-${d}.png` }); console.log(d, 'hosts', c); await p.close()
  }
}
