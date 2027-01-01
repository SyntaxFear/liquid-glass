// what has the focus, in words; and a picture
exports.focus = (p) => p.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return 'BODY'; return `${a.tagName}[${a.getAttribute('role') ?? ''}] ${(a.getAttribute('aria-label') || a.textContent || a.name || '').trim().slice(0, 60)}` })
exports.pic = (p, n) => p.screenshot({ path: `${__dirname}/pic/${n}.png` })
exports.wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
