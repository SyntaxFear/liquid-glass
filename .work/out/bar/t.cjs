process.env.BARS = '1'
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs')
const O = '/home/user/liquid-glass/.work/out/bar/'
L.run('main', async ({ open, ok }) => {
  for (const [d, sel, theme] of [['glass-phone-input-basic', 'button', 'dark'], ['glass-combobox-basic', '[role=combobox]', 'dark'], ['glass-select-search', 'button', 'light']]) {
    const p = await open(d, { theme, width: 560, height: 560 }).catch(() => null); if (!p) continue
    await p.locator('[data-stage] ' + sel).first().click(); await p.waitForTimeout(3500)
    const list = p.locator('[role=listbox]').last(); await list.hover(); await p.mouse.wheel(0, 120); await p.waitForTimeout(700)
    const m = () => p.evaluate(() => { const l = [...document.querySelectorAll('[role=listbox]')].at(-1), b = l.parentElement.querySelector('[data-glass-scroll-bar]'), t = b.firstElementChild, r = (e) => { const x = e.getBoundingClientRect(); return [x.left, x.top, x.width, x.height].map(Math.round) }; return { list: r(l), bar: r(b), thumb: r(t), vis: b.hasAttribute('data-visible'), top: l.scrollTop, max: l.scrollHeight - l.clientHeight, room: l.offsetWidth - l.clientWidth } })
    const a = await m(); console.log(d, JSON.stringify(a)); await p.screenshot({ path: O + d + '.png' })
    ok('shown', a.vis); ok('no room taken', a.room === 0)
    const x = a.thumb[0] + 9, y = a.thumb[1] + a.thumb[3] / 2
    await p.mouse.move(x, y); await p.waitForTimeout(300); await p.mouse.down(); await p.mouse.move(x, a.bar[1] + a.bar[3] + 40, { steps: 6 }); const b = await m(); ok('drag to the end', b.max - b.top < 2, JSON.stringify(b)); await p.mouse.up()
    ok('still open', await list.isVisible()); ok('focus stays', await p.evaluate(() => /INPUT/.test(document.activeElement.tagName) || !!document.activeElement.closest('[role=listbox]')))
    await p.mouse.move(5, 5); await p.waitForTimeout(1200); ok('gone again', !(await m()).vis)
    await p.context().close()
  }
})
