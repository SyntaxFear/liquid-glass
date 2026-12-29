module.exports = async ({ open, ok, settle }) => {
  const all = (process.env.ONLY || 'Tz,Calc,Book,Eq,Funnel,Gantt,News,Bell,Like,Tilt,Rec,Look,Sign,Talk,View').split(',')
  for (const n of all) {
    const say = (...x) => console.log(n, ...x)
    for (const [k, o, big] of [['240', { width: 240 }], ['200%', { width: 390 }, 1], ['ja rtl', { width: 320, dir: 'rtl', lang: 'ja' }], ['1600', { width: 1600 }]]) {
      const p = await open('c/' + n, { nogl: true, wait: 350, ...o })
      if (big) { await p.addStyleTag({ content: 'html{font-size:32px}' }); await settle(p, 250) }
      const r = await p.evaluate(() => { const W = document.documentElement; const out = []; for (const e of document.querySelectorAll('#root button, #root input, #root [role=slider]')) { const b = e.getBoundingClientRect(); if (b.width && (b.right > innerWidth + 1 || b.left < -1) && !e.closest('[inert],[aria-hidden=true]')) out.push((e.ariaLabel || e.textContent).slice(0, 20)) } return { wide: W.scrollWidth - innerWidth, out: out.slice(0, 4) } })
      if (r.wide > 0 || r.out.length) say(k, JSON.stringify(r))
      if (big || k === '240') await p.screenshot({ path: `${__dirname}/s-${n}-${big ? 'big' : '240'}.png` })
      if (k === '1600') {
        say('\n' + (await p.locator('#root').ariaSnapshot()).split('\n').slice(0, 26).join('\n'))
        // Tab through and out, both ways.
        const seen = []; for (let i = 0; i < 9; i++) { await p.keyboard.press('Tab'); seen.push(await p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.role || e.tagName}:${(e.ariaLabel || e.textContent || '').slice(0, 12)}` })) }
        say('tab', seen.join(' > '))
      }
      await p.done()
    }
  }
}
