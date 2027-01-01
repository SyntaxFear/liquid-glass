module.exports = async ({ open, settle }) => {
  for (const gap of [150, 400, 900]) { const p = await open('sight/Row', { nogl: true, width: 900 }); await p.getByRole('tab').first().focus()
    const s = () => p.evaluate(() => { const r = document.querySelector('[role=tablist]'), t = document.activeElement.closest('[data-sortable-row]'); return `${t.textContent} at ${Math.round(r.scrollLeft)}/${r.scrollWidth - r.clientWidth} out ${Math.round(t.getBoundingClientRect().right - r.getBoundingClientRect().right)}` })
    await p.evaluate(() => { const r = document.querySelector('[role=tablist]'); window.S = []; r.addEventListener('scroll', () => S.push(Math.round(r.scrollLeft))); for (const n of ['scrollIntoView', 'scrollTo', 'scrollBy']) { const was = Element.prototype[n]; Element.prototype[n] = function (...a) { S.push(n + JSON.stringify(a)); return was.apply(this, a) } } const f = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function (o) { S.push('focus' + JSON.stringify(o ?? null)); return f.call(this, o) } })
    for (let i = 0; i < 8; i++) { await p.keyboard.press('ArrowRight'); await settle(p, gap); console.log(gap, await s(), (await p.evaluate(() => S.splice(0))).join(' ').slice(0, 260)) }
    await settle(p, 1200); console.log('rest', await s()); await p.done() }
}
