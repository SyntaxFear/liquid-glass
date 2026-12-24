// frames of fn over ms after act
const film = (p, act, probe, ms = 700) => p.evaluate(async ([act, probe, ms]) => {
  const f = new Function('return (' + probe + ')')(), out = []
  await new Promise((r) => requestAnimationFrame(r)); out.push(['before', f()])
  new Function(act)(); const t0 = performance.now()
  await new Promise((done) => { const tick = () => { const t = performance.now() - t0; out.push([Math.round(t), f()]); t < ms ? requestAnimationFrame(tick) : done() }; requestAnimationFrame(tick) })
  return out
}, [act, probe.toString(), ms])
const show = (name, fr) => { const pick = fr.filter((_, i) => i < 8 || i % 6 === 0 || i === fr.length - 1).slice(0, 16); console.log('--', name, fr.length, 'frames'); console.log(pick.map(([t, v]) => `${t}: ${JSON.stringify(v)}`).join('\n')) }
module.exports = async ({ open, ok }) => {
  const parts = (process.env.PARTS || 'soft,alert,items,chart,msg,chips,board,att').split(',')
  for (const reduced of process.env.RED ? [true] : [false]) for (const part of parts) {
    const p = await open(`zz-m1&part=${part}`, { reduced, nogl: part !== 'chart' && !process.env.GL })
    const O = (sel) => `parseFloat(getComputedStyle(document.querySelector('${sel}')).opacity).toFixed(2)`
    if (part === 'soft') {
      show('soft', await film(p, 'go()', () => { const q = (s) => document.querySelector(s); const l = [...document.querySelectorAll('#word [data-glass-letter]')]; return { w: ['count', 'word', 'wrap'].map((i) => q('#' + i).offsetWidth + 'x' + q('#' + i).offsetHeight), letters: l.slice(0, 3).map((e) => +(+getComputedStyle(e).opacity).toFixed(2)), icon: q('#icon [data-glass-in]') && +(+getComputedStyle(q('#icon [data-glass-in]')).opacity).toFixed(2), turn: getComputedStyle(q('#word svg')).rotate } }, 600))
      const t = await p.evaluate(() => [...document.querySelectorAll('#soft > *')].map((b) => [b.id, b.innerText, b.offsetWidth, b.offsetHeight]))
      console.log(JSON.stringify(t)); console.log(await p.locator('#soft').ariaSnapshot())
      await p.screenshot({ path: `${__dirname}/soft-${process.env.TAG || 'new'}${reduced ? '-r' : ''}.png` })
    }
    if (part === 'alert') for (const g of [0, 1]) {
      if (g) { await p.evaluate(() => glass()); await p.waitForTimeout(500) }
      const probe = () => [document.querySelector('#alert').offsetHeight, Math.round(document.querySelector('#under').getBoundingClientRect().top)]
      show('alert to answer', await film(p, 'go()', probe)); show('and back, turned half way', await film(p, 'go(); setTimeout(go, 120)', probe))
      show('close while turning', await film(p, 'go(); setTimeout(() => document.querySelector("#alert button[aria-label=Close]").click(), 100)', () => { const a = document.querySelector('#alert'); return [a?.offsetHeight ?? -1, Math.round(document.querySelector('#under').getBoundingClientRect().top)] }, 600))
      await p.evaluate(() => {}); 
    }
    if (part === 'items') {
      const probe = () => [...document.querySelectorAll('[data-glass-item-ground]')].map((m) => +getComputedStyle(m).opacity ? Math.round(m.getBoundingClientRect().top - m.parentElement.getBoundingClientRect().top) : null)
      show('item 0>2', await film(p, 'go(2)', probe)); show('2>1 swipe row', await film(p, 'go(1)', probe)); show('none', await film(p, 'go(null)', probe, 60)); show('null>3', await film(p, 'go(3)', probe, 100)); await p.evaluate(() => many()); await p.waitForTimeout(100); show('several', await film(p, 'go(2)', probe, 100))
      console.log(await p.evaluate(() => [...document.querySelectorAll('[data-glass-item-cut]')].map((c) => c.style.overflow)))
    }
    if (part === 'chart') {
      const probe = () => [...document.querySelectorAll('[role=slider]')][0].parentElement.querySelector('[aria-hidden]').querySelectorAll('span').length + ' ' + [...[...document.querySelectorAll('[role=slider]')][0].parentElement.querySelector('[aria-hidden]').querySelectorAll('span')].slice(0, 12).map((e) => { const r = e.getBoundingClientRect(); return (e.textContent || '-') + '@' + Math.round(r.top) + (+getComputedStyle(e).opacity < 1 ? '/' + (+getComputedStyle(e).opacity).toFixed(1) : '') }).join(' ')
      show('chart', await film(p, 'go()', probe, 60)); await film(p, 'go()', probe, 500); show('glides back to set 1', await film(p, 'go()', probe, 400)); show('lie', await film(p, 'lie()', probe, 400))
    }
    if (part === 'msg') {
      const probe = () => [Math.round(document.querySelector('#after').getBoundingClientRect().top), ...['👍', '❤️'].map((e) => [...document.querySelectorAll('#msgs button')].filter((b) => b.textContent.startsWith(e)).map((b) => { const r = b.getBoundingClientRect(); return `${e}${Math.round(r.left)}/${(+getComputedStyle(b).opacity).toFixed(1)}${b.inert ? 'gone' : ''}` }).join(' '))]
      show('first', await film(p, "set(['👍'])", probe, 400)); show('second', await film(p, "set(['👍','❤️'])", probe, 300)); await p.waitForTimeout(500); show('first goes', await film(p, "set(['❤️'])", probe, 400)); show('last goes', await film(p, 'set([])', probe, 400))
      show('retry', await film(p, 'say("sending")', () => { const e = document.querySelector('#msgs [data-glass-message-meta] span'); return [e.textContent, (+getComputedStyle(e).opacity).toFixed(2)] }, 450))
      console.log(await p.locator('#msgs').ariaSnapshot())
    }
    if (part === 'chips') show('chip b goes', await film(p, "set(['a','c'])", () => [...document.querySelectorAll('[role=group] > *')].map((e) => [e.textContent, (+getComputedStyle(e).opacity).toFixed(2), Math.round(e.getBoundingClientRect().left)].join(' ')), 300))
    if (part === 'board') { const probe = () => [...document.querySelectorAll('[data-sortable-row]')].map((e) => e.dataset.sortableRow + ':' + (+getComputedStyle(e).opacity).toFixed(2)).join(' '); show('add', await film(p, "add('9')", probe, 250)); show('move', await film(p, 'move()', probe, 200)) }
    if (part === 'att') {
      show('to uploading', await film(p, "set('uploading')", () => { const v = document.querySelector('[data-stage] [role=progressbar]')?.parentElement; return v ? [getComputedStyle(v).opacity, getComputedStyle(v.firstElementChild).opacity].map((x) => (+x).toFixed(2)) : null }, 300))
      show('failed', await film(p, "set('failed')", () => { const v = document.querySelector('[aria-label^=Retry]'); return v && (+getComputedStyle(v).opacity).toFixed(2) }, 250))
      show('again', await film(p, "set('uploading')", () => { const v = document.querySelector('[data-stage] [role=progressbar]')?.parentElement; return v ? [getComputedStyle(v).opacity, getComputedStyle(v.firstElementChild).opacity].map((x) => (+x).toFixed(2)) : null }, 300))
      show('check', await film(p, 'check()', () => { const s = [...document.querySelectorAll('input[type=checkbox] ~ svg')].pop(); return [(+getComputedStyle(s).opacity).toFixed(2), getComputedStyle(s.previousElementSibling).backgroundColor] }, 250))
    }
    await p.context().close()
  }
}
