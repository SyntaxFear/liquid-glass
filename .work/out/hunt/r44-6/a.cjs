const { slow, flick, log, box, wait } = require('./h.cjs')
const S = '#s [data-tip]'
module.exports = async ({ open, ok, settle }) => {
  const top = (p) => p.evaluate(() => { const g = [...document.querySelectorAll('#s [role=group][tabindex="-1"]')], t = g.filter((e) => !e.inert).map((e) => e.querySelector('[data-tip]').dataset.tip + ' ' + e.style.translate + ' ' + e.style.opacity + ' ' + e.style.scale).join('|'); return t + ' n=' + g.length + ' ' + (document.querySelector('#s [aria-live]')?.textContent) + ' roomy=' + !!document.querySelector('#s [data-roomy]') })
  const T = {
    // (Only a finger: a mouse's moves that are not waited for reach the page after the button is up, which no browser of a visitor does.)
    async finger() { for (const burn of [15, 30, 45]) for (const [ms, n, far] of [[80, 5, 140], [100, 8, 110], [150, 10, 120]]) {
      const p = await open('a/Loop', { width: 390, height: 600, touch: true, nogl: true }); let went = 0, N = 8; await p.evaluate((ms) => { const f = () => { const t = performance.now(); while (performance.now() - t < ms); requestAnimationFrame(f) }; f() }, burn)
      await p.evaluate(() => { window.ev = []; for (const t of ['pointerdown', 'pointermove', 'pointerup']) document.addEventListener(t, (e) => window.ev.push([t[7], Math.round(e.clientX)]), true) }); const lost = []
      for (let i = 0; i < N; i++) { await log(p); await p.evaluate(() => { window.ev = [] }); await flick(p, [230, 90], [230 - far, 95], ms, n, true); await settle(p, 800); const l = await log(p); if (l.length === 1) went++; else lost.push(await p.evaluate(() => window.ev.map((e) => e.join('')).join(' '))) }
      ok(`finger, frames of ${burn}+: ${far}px in ${ms}ms`, went === N, `${went}/${N} ${lost.slice(0, 2).join(' | ')}`); await p.done() } },
    // steps of keys and buttons at the pace of a quick person, the page answering late
    async kept() { for (const rate of [4]) for (const K of ['Own', 'KFrame', 'KTransition', 'KDeferred', 'K100', 'Inbox', 'Loop']) {
      const p = await open('a/' + K, { width: 700, height: 500, nogl: true }); await slow(p, rate); const next = p.getByRole('button', { name: 'Next card' }), prev = p.getByRole('button', { name: 'Previous card' })
      const nb = await next.boundingBox(), pb = await prev.boundingBox(); const c = async (b) => { await p.mouse.move(b.x + 10, b.y + 10); await p.mouse.down(); await p.mouse.up() }
      const seen = []; await p.evaluate(() => { window.tops = []; const f = () => { const t = document.querySelector('#s [aria-live]')?.textContent; if (window.tops.at(-1) !== t) window.tops.push(t); requestAnimationFrame(f) }; f() })
      for (let i = 0; i < 3; i++) { await c(nb); await wait(110) } await settle(p, 900); seen.push(await log(p), await top(p))
      if (K !== 'Inbox') { await c(pb); await wait(60); await c(nb); await wait(60); await c(pb); await settle(p, 1000); seen.push(await log(p), await top(p)) }
      await p.locator('#s').getByRole('button', { name: 'Next card' }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowLeft'); await settle(p, 1000); seen.push(await log(p), await top(p))
      console.log(K, JSON.stringify(seen), JSON.stringify(await p.evaluate(() => window.tops))); await p.done() } },
    // turned back half way; taken away in the middle; narrower meanwhile; reduced; the theme turns
    async two() { for (const reduced of [false, true]) { const p = await open('a/Own', { width: 700, height: 500, reduced, nogl: true }); await slow(p, 4)
      const b = await box(p, '#s [tabindex="-1"]:not([inert])')
      await p.mouse.move(b.x + 200, b.y + 90); await p.mouse.down(); for (let i = 1; i < 12; i++) { await p.mouse.move(b.x + 200 - i * 12, b.y + 90); await wait(16) } await p.setViewportSize({ width: 500, height: 500 }); await p.mouse.up(); await settle(p, 150); await flick(p, [b.x + 100, b.y + 90], [b.x + 260, b.y + 90], 200, 12); await settle(p, 1000); console.log('two', reduced, JSON.stringify(await log(p)), await top(p))
      await p.mouse.move(b.x + 200, b.y + 90); await p.mouse.down(); for (let i = 1; i < 9; i++) { await p.mouse.move(b.x + 200 - i * 12, b.y + 90); await wait(16) } await p.keyboard.press('Escape'); await p.mouse.up(); await settle(p, 800); console.log('escape', JSON.stringify(await log(p)), await top(p))
      await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 60); await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; window.mount(false) }); await settle(p, 300); await p.evaluate(() => window.mount(true)); await settle(p, 700); console.log('again', JSON.stringify(await log(p)), await top(p)); await p.done() }
      for (const K of ['Parts', 'Lazy']) { const p = await open('a/' + K, { width: 700, height: 500, nogl: true, wait: 200 }); await slow(p, 4); await settle(p, 1100); if (K === 'Parts') { await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 1200) } await settle(p, 600); console.log(K, JSON.stringify(await log(p)), await top(p)); await p.done() } },
    async pics() { for (const [w, h, theme] of [[390, 420, 'light'], [900, 420, 'dark']]) { const p = await open('a/Own', { width: w, height: h, theme, wait: 2000 }); await p.screenshot({ path: __dirname + '/pic/a0-' + w + '.png' }); const b = await box(p, '#s [tabindex="-1"]:not([inert])'); await flick(p, [b.x + 200, b.y + 90], [b.x + 60, b.y + 95], 150, 10); await p.getByRole('button', { name: 'Next card' }).click(); await p.evaluate((t) => { document.documentElement.dataset.theme = t }, theme === 'dark' ? 'light' : 'dark'); await settle(p, 3000); await p.screenshot({ path: __dirname + '/pic/a1-' + w + '.png' }); await p.done() } },
    async busy() { for (const burn of [30, 60]) for (const finger of [true, false]) for (const [ms, n] of [[80, 5], [120, 8]]) {
      const p = await open('a/Own', { width: 390, height: 600, touch: finger, nogl: true }); let went = 0, N = 5
      for (let i = 0; i < N; i++) { await log(p); const b = await box(p, '#s [tabindex="-1"]:not([inert])'); await p.evaluate((ms) => { window.go = 1; const f = () => { const t = performance.now(); while (performance.now() - t < ms); if (window.go) requestAnimationFrame(f) }; f() }, burn); await flick(p, [b.x + 200, b.y + 90], [b.x + 60, b.y + 95], ms, n, finger); await settle(p, 200); await p.evaluate(() => { window.go = 0 }); await settle(p, 600); const l = await log(p); if (l.length === 1 && typeof l[0] === 'number') went++; else console.log('   ', JSON.stringify(l)) }
      ok(`busy ${burn} ${finger ? 'finger' : 'mouse'} ${ms}ms/${n}`, went === N, `${went}/${N}`); await p.done() } },
    async flicks() { for (const rate of (process.env.R ?? '4,6').split(',').map(Number)) for (const finger of [false]) for (const [ms, n] of [[60, 4], [100, 6], [180, 10]]) {
      const p = await open('a/Own', { width: 390, height: 600, touch: finger, nogl: !process.env.GL }); await slow(p, rate); let went = 0, N = 5
      for (let i = 0; i < N; i++) { await log(p); const b = await box(p, '#s [tabindex="-1"]:not([inert])'); await flick(p, [b.x + 200, b.y + 90], [b.x + 60, b.y + 95], ms, n, finger); await settle(p, 900); const l = await log(p); if (l.length === 1 && typeof l[0] === 'number') went++; else console.log('   ', JSON.stringify(l)) }
      ok(`flick x${rate} ${finger ? 'finger' : 'mouse'} ${ms}ms/${n}`, went === N, `${went}/${N} ${await top(p)}`); await p.done() } },
  }
  for (const k of (process.env.ONLY ?? Object.keys(T).join()).split(',')) await T[k]()
}
