// Every demo with something that opens: each such button tapped, what opened measured against the window. S=320x568 PART=0..2
const fs = require('fs')
module.exports = async ({ open, wait }) => {
  const [W, H] = (process.env.S || '320x568').split('x').map(Number), part = +(process.env.PART ?? 0), re = new RegExp(process.env.ONLY || '.')
  const ids = fs.readdirSync('/home/claude/liquid-glass/src/docs/demos').map((f) => f.replace('.tsx', '')).filter((f) => /action-bar|toolbar|breadcrumb|menubar|navbar|navigation|sidebar|fab|floating|table-of|filters|split|hover|tooltip|event-cal|data-table|item-|input-group|field-|copy|chart-r|kanban|tree-view|audio|video|voice|trace|message|attachment|prompt|rich-text|questionnaire|toast|dialog-|sheet-|command-|popconfirm|dropdown|menu-|emoji|date-|time-p|color-p|phone|select|combobox|tags|tour|lightbox|chip|avatar-g|action-b|calendar|image-cr|file-up|code-block|stepper|pagination|button-group|tab-bar/.test(f) && !/skeleton|sweep/.test(f)).filter((f) => re.test(f)).filter((_, i) => i % 3 === part), t0 = Date.now()
  for (const id of ids) { if (Date.now() - t0 > 150000) { console.log('stopped before', id); break }
    let h; try { h = await open(id, { touch: true, width: W, height: H }) } catch (e) { console.log(id, 'NOT THERE'); continue } const { p } = h
    const B = p.locator('[data-stage] :is([aria-haspopup],[aria-expanded]):visible'), n = Math.min(await B.count(), +process.env.MAX || 4)
    const wide = await p.evaluate((W) => document.scrollingElement.scrollWidth - W, W); if (wide > 0) console.log(id, 'WIDE at rest', wide)
    for (let i = 0; i < n; i++) try {
      const l = B.nth(i); if (!(await l.isVisible().catch(() => false))) continue; await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await wait(250); const name = await l.evaluate((e) => (e.getAttribute('aria-label') ?? e.textContent).slice(0, 16)); await h.tap(l); await wait(1000)
      const r = await p.evaluate(([W, H]) => { const vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), R = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round) }
        const all = [...document.querySelectorAll('[data-glass-popup],[role=dialog],[role=menu],[role=listbox],[role=alertdialog],[role=tooltip]')].filter(vis).filter((e) => !e.closest('[data-stage]') || e.matches('[data-glass-popup],[role=dialog],[role=menu],[role=alertdialog]')).filter((e, i, a) => !a.some((o) => o !== e && o.contains(e)))
        const bad = all.filter((e) => { const b = R(e); return b[0] < 0 || b[2] > W || b[1] < 0 || b[3] > H }).map((e) => 'OFF ' + R(e))
        const cut = all.flatMap((e) => { const o = e.getBoundingClientRect(); return [...e.querySelectorAll('button,input,[role^=option],[role^=menuitem],h2,h3')].filter(vis).filter((x) => { const b = x.getBoundingClientRect(); return b.width > 3 && x.type !== 'range' && (b.right > o.right + 1 || b.left < o.left - 1) && !x.closest('[class*=overflow-x]') }).map((x) => 'CUT ' + (x.getAttribute('aria-label') ?? x.textContent).slice(0, 14) + R(x) + ' in ' + R(e)) })
        return { n: all.length, say: [...bad, ...cut.slice(0, 2)], wide: document.scrollingElement.scrollWidth - W } }, [W, H])
      if (r.say.length || r.wide > Math.max(0, wide)) { console.log(id, `[${name}]`, r.say.join(' ; '), r.wide > 0 ? 'WIDE ' + r.wide : ''); await h.shot(`g-${W}-${id}-${i}`) }
      for (let j = 0; j < 2 && r.n; j++) { await p.keyboard.press('Escape'); await wait(500) }
    } catch (e) { console.log(id, i, 'NOT', e.message.slice(0, 80).replace(/\n/g, ' ')) }
    if (h.errs.length) console.log(id, 'ERR', h.errs.slice(0, 2)); await h.close() }
  console.log(ids.length, 'demos', (Date.now() - t0) / 1000) }
