// Every thing in a Dialog in a Sheet, by keyboard alone: Tab there and round, what opens, Escape one layer at a time, focus back.
const W = () => { const e = document.activeElement; if (!e || e === document.body) return 'BODY'; const n = e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map((i) => document.getElementById(i)?.textContent).join(' ').trim() || e.labels?.[0]?.innerText || e.innerText || e.placeholder || e.id; const where = e.closest('#thing') ? 'T' : e.closest('#dlg') ? 'D' : e.closest('#sheet') ? 'S' : 'P'; const b = e.getBoundingClientRect(); return `${where}:${e.getAttribute('role') || e.tagName.toLowerCase()}:${(n || '?NONAME').replace(/\s+/g, ' ').slice(0, 24)}${b.width < 2 ? '(0)' : ''}` }
const L = () => ({ sheet: !!document.querySelector('#sheet'), dlg: !!document.querySelector('#dlg'), pops: [...document.querySelectorAll('[role=listbox],[role=menu],[role=dialog],[role=alertdialog],[role=grid],[role=tooltip]')].filter((e) => !['sheet', 'dlg'].includes(e.id) && !e.closest('[inert]') && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().height > 8).length })
module.exports = async ({ open }) => {
  const p = await open(process.env.BOX ? 'Nest2' : 'Nest', { at: process.env.BOX, nogl: true, width: 1000, height: 900, reduced: process.env.RED === '1' })
  const all = await p.evaluate(() => names), [i, n] = (process.env.PART || '0/1').split('/').map(Number)
  const ids = process.env.IDS ? process.env.IDS.split(',') : all.filter((_, k) => k % n === i)
  const w = (ms) => p.waitForTimeout(ms), key = async (k, ms = 60) => { await p.keyboard.press(k); await w(ms) }
  for (const id of ids) { p.errs.length = 0; try {
    const out = []; await p.evaluate((x) => { show(null); show(x) }, id); await w(150)
    await p.focus('#t1'); await key('Enter', 700); await p.focus('#t2'); await key('Enter', 800)
    let l = await p.evaluate(L); if (!l.dlg) { console.log('FAIL', id, 'not opened', JSON.stringify(l)); continue }
    const base = l.pops, first = await p.evaluate(W)
    await p.focus('#before'); const seq = []; let own = 0
    for (let k = 0; k < 40; k++) { await key('Tab', 35); const f = await p.evaluate(W); seq.push(f); if (f.startsWith('D:') || f === 'BODY' || f.startsWith('S') || f.startsWith('P')) break }
    const back = []; for (let k = 0; k < 40; k++) { await key('Shift+Tab', 35); const f = await p.evaluate(W); if (/^D.*Before/.test(f)) break; back.push(f); if (!/^T/.test(f)) break }
    const s1 = seq.filter((x) => x.startsWith('T')), s2 = back.reverse().filter((x) => x.startsWith('T'))
    if (!/^D.*Cancel/.test(seq.at(-1))) out.push('TAB END ' + seq.at(-1)); if (s1.join('|') !== s2.join('|')) out.push(`BACK DIFFERS ${s2.join('|')}`)
    if (seq.some((x) => /NONAME/.test(x))) out.push('NONAME')
    // what opens, from every stop
    for (let k = 0; k < Math.min(s1.length, 8); k++) for (const o of /input|textbox|combobox|spin|textarea/.test(s1[k]) ? ['ArrowDown', 'Alt+ArrowDown'] : ['Enter']) {
      if (!(await p.evaluate(L)).dlg) { await p.focus('#t2'); await key('Enter', 700) }
      await p.focus('#before'); for (let j = 0; j <= k; j++) await key('Tab', 35)
      const from = await p.evaluate(W); await key(o, 600); const m = await p.evaluate(L), inn = await p.evaluate(W)
      if (m.dlg && m.pops > base) { let c = 0, e = m; while (c < 4 && e.dlg && e.pops > base) { await key('Escape', 600); c++; e = await p.evaluate(L) } const f = await p.evaluate(W)
        out.push(`${f === from && e.dlg && c === 1 ? 'ok' : 'CHECK'} ${from} ${o} -> ${inn} esc${c} ${e.dlg ? '' : 'DIALOG GONE '}-> ${f === from ? 'same' : f}`) }
      else if (!m.dlg) out.push(`closed by ${o} on ${from}: ${m.sheet} ${inn}`)
      else if (inn !== from) out.push(`moved ${from} ${o} -> ${inn}`) }
    if (!(await p.evaluate(L)).dlg) { await p.focus('#t2'); await key('Enter', 700) }
    await p.focus('#before'); if (s1.length) await key('Tab', 60)
    const a = await p.evaluate(W); await key('Escape', 700); const e1 = await p.evaluate(L), f1 = await p.evaluate(W); let extra = 0
    if (e1.dlg) { extra = 1; await key('Escape', 700) } const e2 = await p.evaluate(L), f2 = await p.evaluate(W)
    if (extra || e2.dlg || !e2.sheet || !/Open dialog/.test(f2)) out.push(`ESC from ${a}: ${JSON.stringify(e1)} ${f1}; ${JSON.stringify(e2)} ${f2}`)
    await key('Escape', 700); const e3 = await p.evaluate(L), f3 = await p.evaluate(W); if (e3.sheet || !/Open sheet/.test(f3)) out.push('ESC SHEET ' + JSON.stringify(e3) + f3)
    console.log(`${id} [${first}] ${s1.join(' | ')}${out.map((x) => '\n    ' + x).join('')}${p.errs.length ? '\n    ERR ' + p.errs.join(' ## ').slice(0, 400) : ''}`)
  } catch (e) { console.log('THREW', id, e.message.slice(0, 200)) } }
}
