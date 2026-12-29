module.exports = async ({ open, ok, settle: s }) => {
  for (const part of (process.env.P ?? 'org,seat,flip').split(',')) for (const width of [1200, 390]) {
    const p = await open('tab/F', { nogl: true, width, height: 800, lang: `en&part=${part}&frame=table` })
    const m = () => p.evaluate(() => { const t = document.querySelector('table'); let b = t.parentElement; while (b && !/auto|scroll/.test(getComputedStyle(b).overflowX)) b = b.parentElement; if (!b) return 'none'; const r = b.getBoundingClientRect().right; return [b.scrollWidth, b.clientWidth, t.offsetWidth, [...t.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > r + 0.5).slice(0, 6).map((e) => e.tagName + ' ' + String(e.className.baseVal ?? e.className).slice(0, 60)).join(' / ')] })
    console.log(part, width, JSON.stringify(await m())); if (part === 'org') { await p.locator('[data-card=lena]').click(); await s(p, 900); console.log('  after', JSON.stringify(await m())) }
    await p.done()
  }
}
