exports.said = (p) => p.evaluate(() => (window.said ?? []).splice(0))
exports.F = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName}[${a.getAttribute('role') ?? ''}] ${(a.ariaLabel || a.textContent || a.id).slice(0, 40)}` })
exports.shot = (p, n) => p.screenshot({ path: `${__dirname}/pic/${n}.png` })
exports.step = (p, ...a) => console.log('·', ...a)
