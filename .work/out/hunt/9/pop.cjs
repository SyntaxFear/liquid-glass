process.env.BARS = '1'
const fs = require('fs'), audit = eval('(' + fs.readFileSync(__dirname + '/audit.js', 'utf8').replace(/^\/\/.*\n/, '') + ')')
const M = { desk: { nogl: true }, small: { nogl: true, width: 700, height: 420 }, p390: { nogl: true, phone: true }, p320: { nogl: true, phone: true, viewport: { width: 320, height: 640 } }, rtl: { nogl: true, dir: 'rtl' }, rtlsmall: { nogl: true, dir: 'rtl', width: 700, height: 420 }, rtl390: { nogl: true, dir: 'rtl', phone: true } }
const mode = process.env.MODE || 'desk', part = +process.env.PART || 0, parts = +process.env.PARTS || 2
const demos = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4))
const T = '[aria-haspopup]:not([aria-haspopup=false]),[role=combobox],[aria-expanded],[data-slot*=trigger],[data-popup-open]'
const want = demos.filter((d) => /^glass-(select|combobox|multi|phone|tags|date|time|color|filters|emoji|dialog|sheet|popover|tooltip|dropdown|menu|context|menubar|command|hover|popconfirm|lightbox|tour|floating|navbar|sidebar|navigation|breadcrumb|toolbar|action-bar|table-of|toast|search|split|event|data-table|chart|prompt|voice|message|attachment|item|trace|rich|chip|copy|accordion|avatar-group|kbd|image|file)/.test(d)).filter((_, i) => i % parts === part)
module.exports = async ({ open }) => {
  const all = new Set(), q = [...want]
  const work = async () => { for (let d; (d = q.shift()); ) { let p; try {
    p = await open(d, M[mode]); await p.addStyleTag({ content: '[data-stage]{overflow-x:clip}' }); p.setDefaultTimeout(1500)
    const n = Math.min(3, await p.locator(`[data-stage] :is(${T})`).count()); const c = n || Math.min(2, await p.locator('[data-stage] button').count())
    for (let i = 0; i < c; i++) {
      const t = p.locator(n ? `[data-stage] :is(${T})` : '[data-stage] button').nth(i)
      try { if (/context/.test(d)) await t.click({ button: 'right' }); else if (M[mode].phone) await t.tap({ timeout: 1500 }); else { await t.click() } } catch { continue }
      await p.waitForTimeout(1000)
      
      for (const l of await p.evaluate(() => { const o = [], W = document.documentElement.clientWidth, H = innerHeight
        for (const e of document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip],[data-glass-popup],[popover]')) { if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ) continue; let placed = false; for (let q = e; q && !q.dataset.stage; q = q.parentElement) if (/fixed|absolute/.test(getComputedStyle(q).position)) placed = true; if (!placed || /viewport|backdrop/.test(e.dataset.slot ?? '')) continue; const b = e.getBoundingClientRect(); if (b.width < 5) continue
          if (b.left < -1 || b.right > W + 1 || b.top < -1 || b.bottom > H + 1) o.push(`OFFSCREEN ${e.dataset.slot || e.role} ${[b.left, b.top, b.right, b.bottom].map(Math.round)} of ${W}x${H}`)
          else if (b.left < 4 || b.right > W - 4 || b.top < 4 || b.bottom > H - 4) o.push(`TOUCHES ${e.dataset.slot || e.role} ${[b.left, b.top, b.right, b.bottom].map(Math.round)} of ${W}x${H}`) }
        o.push('OPENED ' + [...new Set([...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip],[data-glass-popup]')].filter((e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map((e) => (e.dataset.slot || e.role) + ' ' + ['width','height'].map((k) => Math.round(e.getBoundingClientRect()[k])).join('x') + (e.closest('[data-stage]') ? ' in' : '')))].join(','))
        return o })) all.add(`${l.split(' ')[0]} | ${d} #${i} | ${l}`)
      await p.keyboard.press('Escape'); await p.waitForTimeout(250); await p.keyboard.press('Escape'); await p.waitForTimeout(100)
    } } catch (e) { console.log('ERR', d, e.message.slice(0, 120)) } await p?.context().close() } }
  await Promise.all([work(), work(), work(), work(), work()])
  fs.writeFileSync(__dirname + `/pop-${mode}-${part}.txt`, [...all].sort().join('\n') + '\n')
}
