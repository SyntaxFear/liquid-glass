module.exports = async ({ open }) => {
  const S = __dirname + '/', W = process.env.W.split(',')
  if (W.includes('kb')) {
    const p = await open('kb', { nogl: true })
    const f = () => p.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(); return [(a.getAttribute('aria-label') ?? a.textContent).slice(0, 50) + ' <' + a.tagName, Math.round(r.left), window.c.map((x) => x.value + x.column).join(' '), window.co.map((x) => x.value).join(''), [...document.querySelectorAll('[role=status],[aria-live]')].map((x) => x.textContent).filter(Boolean).join('/')].join(' | ') })
    const k = async (...ks) => { for (const x of ks) { await p.keyboard.press(x); await p.waitForTimeout(420); console.log(x.padEnd(12), await f()) } }
    await k('Tab', 'Tab', 'Tab', 'Tab'); await p.evaluate(() => [...document.querySelectorAll('[data-sortable-row]')].find((r) => r.textContent.startsWith('Ferry'))?.focus()); console.log('->', await f())
    await k('Space', 'ArrowRight', 'Space', 'Space', 'ArrowRight', 'ArrowRight', 'Escape', 'ArrowDown', 'Tab', 'Shift+Tab', 'Space', 'ArrowLeft', 'ArrowDown', 'Space')
    await p.evaluate(() => document.querySelector('[data-sortable-handle]')?.focus()); console.log('header', await f()); await k('Space', 'ArrowRight', 'Space', 'Tab', 'Enter', 'Enter'); await p.locator('[data-stage]').screenshot({ path: S + 'kb.png' })
  }
  if (W.includes('dt')) {
    for (const phone of [true, false]) {
      const p = await open('dt', { nogl: true, phone })
      const st = async (n) => console.log('dt', phone, n, JSON.stringify(await p.evaluate(() => { const t = document.querySelector('table'), b = [...document.querySelectorAll('*')].find((e) => e.contains(t) && /auto|scroll/.test(getComputedStyle(e).overflowX)); const c = [...t.querySelectorAll('tbody tr')].find((r) => r.children.length > 3).children; return { box: [b.clientWidth, b.scrollWidth, Math.round(b.scrollLeft)], cells: [...c].slice(0, 5).map((x) => [Math.round(x.getBoundingClientRect().left - b.getBoundingClientRect().left), Math.round(x.getBoundingClientRect().width), getComputedStyle(x).position[0]]), over: document.documentElement.scrollWidth - innerWidth } })))
      await st('start'); await p.locator('[data-stage]').screenshot({ path: S + `dt-${phone}-0.png` })
      await p.evaluate(() => { const t = document.querySelector('table'); const b = [...document.querySelectorAll('*')].filter((e) => e.contains(t) && /auto|scroll/.test(getComputedStyle(e).overflowX)).at(-1); b.scrollLeft = 200; b.scrollTop = 90 }); await p.waitForTimeout(500); await st('scrolled'); await p.locator('[data-stage]').screenshot({ path: S + `dt-${phone}-1.png` })
      await p.evaluate(() => document.querySelectorAll('button[aria-label^="Details"]')[4].click()); await p.waitForTimeout(500); await p.locator('[data-stage]').screenshot({ path: S + `dt-${phone}-2.png` })
      for (const w of phone ? [844, 320, 390] : [700, 380, 1300]) { await p.setViewportSize({ width: w, height: 760 }); await p.waitForTimeout(500); await st('at ' + w); await p.locator('[data-stage]').screenshot({ path: S + `dt-${phone}-w${w}.png` }) }
    }
  }
  if (W.includes('ag')) {
    const p = await open('ag', { nogl: true, theme: 'dark' })
    const g = () => p.evaluate(() => [...document.querySelectorAll('[aria-label=People] [data-glass-avatar], [aria-label=People] > *')].map((e) => Math.round(e.getBoundingClientRect().left) + ':' + e.textContent.slice(0, 3)).join(' '))
    console.log('ag', await g()); await p.evaluate(() => window.n(7)); await p.waitForTimeout(500); console.log('7', await g()); const a = p.locator('[aria-label=People] [data-glass-avatar]'); await a.nth(1).hover(); await p.waitForTimeout(700); console.log('hover', await g(), await p.locator('[role=tooltip]').allTextContents()); await p.evaluate(() => window.n(2)); await p.waitForTimeout(500); console.log('2', await g()); await p.evaluate(() => window.n(1)); await p.waitForTimeout(500); console.log('1', await g()); await p.evaluate(() => window.n(0)); await p.waitForTimeout(400); console.log('0', await g()); await p.evaluate(() => window.n(6)); await p.waitForTimeout(400); console.log('6', await g())
    await p.locator('[aria-label=People]').evaluate((e) => e.querySelector('[tabindex="0"]')?.focus()); for (const k of ['ArrowRight', 'ArrowRight', 'End', 'Home']) { await p.keyboard.press(k); await p.waitForTimeout(300); console.log(k, await p.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent)) }
    const cap = () => p.evaluate(() => [...document.querySelectorAll('kbd')].map((e) => e.textContent + ':' + getComputedStyle(e).translate + ':' + (e.dataset.down ?? e.dataset.held ?? '')).join(' ')); console.log('kbd', await cap()); await p.keyboard.down('Control'); await p.waitForTimeout(200); console.log('ctrl', await cap()); await p.keyboard.down('k'); await p.waitForTimeout(200); console.log('ctrl k', await cap()); await p.screenshot({ path: S + 'ag.png' }); await p.evaluate(() => window.dispatchEvent(new Event('blur'))); await p.waitForTimeout(200); console.log('blurred', await cap()); await p.keyboard.up('k'); await p.keyboard.up('Control')
  }
}
