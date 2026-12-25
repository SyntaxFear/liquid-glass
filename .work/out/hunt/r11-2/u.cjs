// st(h): what is open, topmost first?, focus, log
exports.mk = (h) => { const p = h.p
  const st = () => p.evaluate(() => { const vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }); const nm = (e) => (e.getAttribute('aria-label') ?? (e.getAttribute('aria-labelledby') && document.getElementById(e.getAttribute('aria-labelledby').split(' ')[0])?.innerText) ?? e.innerText ?? '').slice(0, 24).replace(/\n/g, '|')
    const a = document.activeElement; const desc = (a) => !a ? 'null' : a.tagName + (a.getAttribute('role') ? '.' + a.getAttribute('role') : '') + ':' + (nm(a) || a.getAttribute('placeholder') || a.id)
    return { open: [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox]')].filter(vis).filter((e) => e.closest('[data-stage]') ? e.matches('[role=menu],[role=dialog],[role=alertdialog]') || e.closest('[data-glass-popup],[data-glass-list]') : true).map((e) => e.getAttribute('role') + ':' + nm(e)), focus: desc(a), log: window.log.splice(0).map((x) => x.slice(0, 160)), inert: document.querySelectorAll('[inert]').length } })
  const say = async (t) => { await h.wait(700); const s = await st(); console.log(t.padEnd(44), '| open', s.open.join(', ') || '-', '| focus', s.focus, s.log.length ? '| log ' + s.log.join(' ; ') : ''); if (h.errs.length) console.log('   ERR', h.errs.splice(0).join('\n       ')); return s }
  const click = async (l, o) => { if (typeof l === 'string') l = p.locator(l).last(); if (l.scrollIntoViewIfNeeded) await l.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {}); const q = await h.mid(typeof l === 'string' ? p.locator(l).last() : l); await p.mouse.move(q.x, q.y); await h.wait(60); await p.mouse.click(q.x, q.y, o) }
  const b = (name, r = 'button') => p.getByRole(r, { name, exact: true }).last()
  const key = async (k) => { await p.keyboard.press(k) }
  const step = async (t, f) => { try { await f() } catch (e) { console.log('   !!', t, e.message.split('\n')[0]) } return say(t) }
  return { st, say, click, b, key, step, p } }
