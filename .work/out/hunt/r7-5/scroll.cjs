// A finger comes down on every kind of control and draws up 200 px: the page must scroll, nothing may change.
const fs = require('fs')
const all = fs.readFileSync(__dirname + '/../../../ids.txt', 'utf8').trim().split(/\s+/)
const [a, b] = (process.env.PART || '0/1').split('/').map(Number)
const ids = process.env.IDS ? process.env.IDS.split(',') : all.filter((_, i) => i % b === a)
const Q = 'button,input,textarea,select,a[href],[role=slider],[role=switch],[role=combobox],[role=option],[role=radio],[role=tab],[role=gridcell],[role=treeitem],[role=separator][tabindex],[tabindex="0"],[aria-expanded],canvas,li,tr'
const STATE = () => [...document.querySelectorAll('*')].filter((e) => !e.closest('glass-canvas')).flatMap((e) => { const o = []; for (const n of ['aria-checked', 'aria-selected', 'aria-pressed', 'aria-expanded', 'aria-valuenow', 'aria-current', 'data-open']) if (e.hasAttribute(n)) o.push(n + '=' + e.getAttribute(n)); if ('value' in e && typeof e.value === 'string' && e.tagName !== 'BUTTON') o.push('v=' + e.value); if ('checked' in e && e.checked) o.push('ch'); return o.length ? [(e.getAttribute('role') ?? e.tagName) + ' ' + (e.getAttribute('aria-label') ?? e.textContent.trim().slice(0, 16)) + ' ' + o.join()] : [] })
module.exports = async ({ open, wait }) => {
  const jobs = [...ids]
  const work = async () => { while (jobs.length) { const id = jobs.shift(); let h; const out = []
    try {
      h = await open(id, { touch: true }); const { p } = h
      const n = await p.evaluate((Q) => { const seen = {}; let i = 0; for (const e of document.querySelector('[data-stage]').querySelectorAll(Q)) { if (!e.checkVisibility() ) continue; const b = e.getBoundingClientRect(); if (b.width < 8 || b.height < 8) continue; const k = (e.getAttribute('role') ?? '') + e.tagName + (e.type ?? '') + (e.getAttribute('aria-haspopup') ?? '') + (e.className + '').slice(0, 60); if ((seen[k] = (seen[k] ?? 0) + 1) > 1) continue; e.dataset.probe = i++; e.dataset.kind = `${e.tagName}${e.getAttribute('role') ? '/' + e.getAttribute('role') : ''} "${(e.getAttribute('aria-label') ?? e.textContent.trim()).slice(0, 18)}"` } return i }, Q)
      for (let i = 0; i < Math.min(n, 14); i++) {
        const at = await p.evaluate((i) => { const e = document.querySelector(`[data-probe="${i}"]`); if (!e) return null; let b = e.getBoundingClientRect(); scrollTo(0, scrollY + b.top + Math.min(b.height, 200) / 2 - 480); b = e.getBoundingClientRect(); const x = b.left + b.width / 2, y = b.top + Math.min(b.height, 200) / 2; const t = document.elementFromPoint(x, y); return { x, y, s: scrollY, kind: e.dataset.kind, ta: t && getComputedStyle(t).touchAction, on: !!t && (e.contains(t) || t.contains(e)) } }, i)
        if (!at || at.x < 0 || at.x > 389) continue
        await wait(120); const was = await p.evaluate(STATE); await p.evaluate(() => { window.inner = 0; if (!window.hears) { window.hears = 1; addEventListener('scroll', (e) => { if (e.target !== document) window.inner++ }, true) } })
        await h.flick({ x: at.x, y: at.y }, 0, -200, 10, 14); for (let l = -1, k = 0; k < 14; k++) { await wait(120); const y = await p.evaluate(() => scrollY); if (y === l && k > 3) break; l = y }
        const now = await p.evaluate(STATE), s = await p.evaluate(() => scrollY)
        const diff = now.filter((x, i) => x !== was[i]).slice(0, 3)
        if ((s - at.s < 120 && !(await p.evaluate(() => window.inner))) || diff.length) out.push(`  ${at.kind} scrolled ${Math.round(s - at.s)} touch-action=${at.ta}${diff.length ? ' CHANGED ' + JSON.stringify(diff) : ''}`)
        if (await p.evaluate(() => !!document.querySelector('dialog:modal,[aria-modal=true]'))) { await p.keyboard.press('Escape'); await wait(300) }
      }
      console.log(id, n, out.length ? '\n' + out.join('\n') : 'ok', h.errs.length ? 'ERR ' + h.errs.join(' | ') : '')
    } catch (e) { console.log(id, 'NOT TESTED', e.message.slice(0, 200)) }
    await h?.close() } }
  await Promise.all([work(), work(), work()])
}
