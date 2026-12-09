module.exports = async ({ open }) => {
  const p = await open('glass-context-menu-basic', { width: 600, height: 560 })
  await p.mouse.click(330, 260, { button: 'right' })
  for (const s of [1, 2, 4, 6, 8, 8]) {
    await p.waitForTimeout(s * 1000)
    console.log(await p.evaluate(() => {
      let f = 0; const m = document.querySelector('[role=menu]')
      if (!m) return 'no menu'
      const out = []; for (let e = m; e && e !== document.body && out.length < 4; e = e.parentElement) { const r = e.getBoundingClientRect(); out.push([Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)].join()) }
      const i = [...m.querySelectorAll('[role=menuitem]')].map((x) => getComputedStyle(x).opacity + '@' + Math.round(x.getBoundingClientRect().x) + ',' + Math.round(x.getBoundingClientRect().y))
      return Math.round(performance.now()) + ' ' + out.join(' | ') + ' :: ' + i.join(' ')
    }))
    await p.screenshot({ path: `/home/user/liquid-glass/.work/out/cm/${s}.png` })
  }
}
