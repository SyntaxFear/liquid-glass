const base = require('../r4-7/util.cjs')
exports.page = async (...a) => { const p = await base.page(...a)
 p.vis = () => p.evaluate(() => { const o = [...document.querySelectorAll('[popover],[role=dialog],[role=alertdialog]')].filter((e) => e.checkVisibility({ opacityProperty: true }) && e.getBoundingClientRect().width > 1 && !/backdrop/.test(e.dataset.slot ?? '')&& e.textContent && !e.querySelector(':scope [popover]:not([hidden]) ')); return o.length })
 p.st = () => p.evaluate(() => { const a = document.activeElement
  const open = [...document.querySelectorAll('[popover],[role=dialog],[role=alertdialog]')].filter((e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && +getComputedStyle(e).opacity > .4 && e.getBoundingClientRect().height > 3 && !/backdrop/i.test(e.dataset.slot ?? '') && e.childElementCount && !e.hasAttribute('data-ending-style') && !e.hasAttribute('data-closed'))
  const name = (e) => (e.getAttribute('aria-label') || e.innerText || e.role || e.tagName).slice(0, 12).replace(/\s+/g, ' ')
  const f = a === document.body ? 'body' : (a.closest('[popover],[role=dialog]') ? 'in>' : '') + ((a.closest('[data-t]')?.dataset.t ? 'T' : '') + (a.dataset.go ? 'GO' : '') || name(a))
  return { open: open.map(name).join('+') || '-', f, log: (window.log ?? []).splice(0).join(' '), inert: document.querySelectorAll('[inert]').length, lock: getComputedStyle(document.documentElement).overflow } })
 p.says = async () => { const s = await p.st(); return `${s.open} f=${s.f} [${s.log}]${s.inert ? ' inert' + s.inert : ''}` }
 return p }
