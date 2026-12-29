module.exports = async ({ open, ok, settle }) => {
  for (const s of ['One', 'Two', 'Sheet']) for (const [n, o, f] of [['big', { width: 390, height: 800 }, 32], ['small', { width: 240, height: 700, theme: 'dark' }, 16], ['rtl', { width: 700, height: 900, dir: 'rtl', theme: 'dark' }, 16]]) {
    const p = await open('size/' + s, { nogl: true, ...o }); await p.evaluate((f) => (document.documentElement.style.fontSize = f + 'px'), f); await settle(p, 900)
    const over = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('[class*=overflow]')).slice(0, 4).map((e) => (e.className?.baseVal ?? e.className).slice(0, 60))]); console.log('  ', s, n, JSON.stringify(over)); await p.screenshot({ path: `${__dirname}/s-${s}-${n}.png`, fullPage: true }); await p.done()
  }
}
