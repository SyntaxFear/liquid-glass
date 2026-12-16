// what a screen reader would be told, field by field, and the live regions' log
exports.listen = (p) => p.evaluate(() => {
  window.live = []; const last = new Map()
  const sel = '[role=status],[role=alert],[aria-live]:not([aria-live=off])'
  const read = () => document.querySelectorAll(sel).forEach((e) => { const t = e.textContent.trim(); if ((last.get(e) ?? '') !== t) { last.set(e, t); window.live.push(`${e.getAttribute('role') ?? e.getAttribute('aria-live')}: ${t || '-'}`) } })
  read(); window.live = []; new MutationObserver(read).observe(document.body, { subtree: true, childList: true, characterData: true })
})
exports.live = (p) => p.evaluate(() => { const l = window.live; window.live = []; return l })
exports.focus = (p) => p.evaluate(() => { const e = document.activeElement; const f = e.closest('[data-slot=field]'); return `${e.tagName.toLowerCase()}${e.getAttribute('role') ? '[' + e.getAttribute('role') + ']' : ''} in ${f?.querySelector('label')?.textContent ?? '-'} "${(e.getAttribute('aria-label') ?? e.textContent).slice(0, 30)}"` })
exports.ax = async (p, say = console.log) => {
  const s = await p.context().newCDPSession(p)
  await s.send('Accessibility.enable'); await s.send('DOM.enable')
  const { nodes } = await s.send('Accessibility.getFullAXTree')
  const { root } = await s.send('DOM.getDocument', { depth: -1 })
  const field = new Map(), walk = (n, f) => { const a = n.attributes ?? []; const i = a.indexOf('data-slot'); if (i >= 0 && a[i + 1] === 'field') f = n.nodeId; field.set(n.backendNodeId, f); (n.children ?? []).forEach((c) => walk(c, f)) }
  walk(root, 0)
  let last
  for (const n of nodes) {
    const f = field.get(n.backendDOMNodeId); if (!f || n.ignored) continue
    const prop = Object.fromEntries((n.properties ?? []).map((x) => [x.name, x.value.value]))
    const role = n.role?.value
    if (!(prop.focusable || /group|listbox|application/.test(role)) || role === 'option') continue
    if (f !== last) { say('--'); last = f }
    say(`  ${role} "${n.name?.value ?? ''}" ${n.value ? '= ' + JSON.stringify(n.value.value) : ''} ${n.description?.value ? 'desc: ' + JSON.stringify(n.description.value) : ''} ${prop.invalid && prop.invalid !== 'false' ? 'INVALID' : ''} ${prop.required ? 'required' : ''} ${prop.checked !== undefined ? 'checked=' + prop.checked : ''} ${prop.disabled ? 'disabled' : ''}`.replace(/ +/g, ' '))
  }
  await s.detach()
}
/** the pills seen: field, text, whether shown and in its room */
exports.pills = (p) => p.evaluate(() => [...document.querySelectorAll('[data-slot=field]')].map((f) => { const l = (f.querySelector('label')?.textContent ?? '?').slice(0, 14); const e = f.querySelector('[data-slot=field-error]')?.textContent; const ps = [...f.querySelectorAll('span.rounded-full, span[class*="A12D39"]')].filter((s) => /A12D39/.test(s.className)); const see = ps.map((s) => { const r = s.getBoundingClientRect(), n = f.nextElementSibling?.getBoundingClientRect(); return `${s.textContent}(${getComputedStyle(s).opacity}${n && r.bottom > n.top + 1 ? ' OVER NEXT ' + Math.round(r.bottom - n.top) : ''}${getComputedStyle(s).visibility === 'hidden' ? ' hidden' : ''})` }); return e || see.length ? `${l}: said=${e ?? '-'} seen=${see.join('|') || '-'} inv=${f.hasAttribute('data-invalid')}` : null }).filter(Boolean))
