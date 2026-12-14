process.env.BARS='1'
module.exports = async ({ open }) => {
  const one = async (x) => { const [d, sel, n] = x.split('@'); let p; try { p = await open(d, { nogl: true, reduced: true, width: 700, height: 700 })
    const t = p.locator(sel).first(); await t.focus(); if (!/option/.test(sel)) { await t.click(); await p.waitForTimeout(700) }
    const at = () => p.evaluate(() => { const r = [...document.querySelectorAll('[data-highlighted],[role=option]:focus,[aria-selected=true][data-cell]')].find((e) => e.checkVisibility()); if (!r) return 'no row'; let b = r.parentElement; while (b && !(/auto|scroll/.test(getComputedStyle(b).overflowY))) b = b.parentElement; if (!b) return 'no box'; const q = r.getBoundingClientRect(), c = b.getBoundingClientRect(); return `${r.textContent.slice(0, 14)} top+${Math.round(q.top - c.top)} bottom+${Math.round(c.bottom - q.bottom)} scroll ${Math.round(b.scrollTop)}/${b.scrollHeight - b.clientHeight}` })
    const out = [await at()]; for (let i = 0; i < +n; i++) await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200); out.push('down ' + await at()); for (let i = 0; i < +n - 1; i++) await p.keyboard.press('ArrowUp'); await p.waitForTimeout(200); out.push('up ' + await at()); for (let i = 0; i < 1; i++) await p.keyboard.press('ArrowUp'); await p.waitForTimeout(200); out.push('up1 ' + await at())
    console.log(d, out.join(' | ')) } catch (e) { console.log('SKIP', x, e.message.slice(0, 120).replace(/\n/g, ' ')) } finally { await p?.context().close() } }
  const jobs = process.env.IDS.split(','); for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map(one))
}
