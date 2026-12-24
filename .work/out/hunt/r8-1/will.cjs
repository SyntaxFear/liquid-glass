// node will.cjs <tree>: a reader's will against a box that follows an answer (words every 30 ms), while its Trace folds and after. TRIES=8 SLOW=1
const fs = require('fs'), path = require('path'), T = '/home/user/liquid-glass/.work/tools/'
const src = fs.readFileSync(T + 'scroller.cjs', 'utf8')
const head = src.slice(0, src.indexOf('const C = {')), tail = src.slice(src.indexOf('const names ='))
const mine = `
const N = +(process.env.TRIES || 8)
const C = {}
for (const when of ['fold', 'words']) for (const how of ['wheel', 'little', 'PageUp', 'ArrowUp', 'finger', 'code', 'view', 'smooth', 'button', 'enter']) C[how + ' / ' + when] = [how, when]
async function onTheWay(p, how, when, phone, K) {
  const l = []; let good = 0
  const c = await p.context().newCDPSession(p)
  for (let i = 0; i < N; i++) {
    await p.evaluate(async ([when, i]) => {
      clearInterval(window.words); await go({ n: 30 })
      set((a) => [...a, { id: 900, plain: true, kind: 'work', busy: true, streaming: true, text: '' }]); await w(500)
      let n = 0; const long = 'One reads this line of the letter, and it goes on for a while. '.repeat(90)
      if (when === 'words') { upd(900, { busy: false }); await w(900) }
      window.words = setInterval(() => upd(900, { text: long.slice(0, (n += 12)) }), 30)
      if (when === 'words') await w(900 + i * 37); else { await w(300); upd(900, { busy: false }); await w(40 + i * 45) }
      window.trace = []; window.from = b().scrollTop
    }, [when, i])
    const r = await p.locator('[data-slot=scroll-area-viewport]').boundingBox(), x = r.x + 150
    let want = null
    if (how === 'wheel') { await p.mouse.move(x, r.y + 200); await p.mouse.wheel(0, -120) }
    if (how === 'little') { await p.mouse.move(x, r.y + 200); for (let k = 0; k < 12; k++) { await p.mouse.wheel(0, -10); await p.waitForTimeout(12) } }
    if (how === 'PageUp') { await p.evaluate(() => b().focus({ preventScroll: true })); await p.keyboard.press('PageUp') }
    if (how === 'ArrowUp') { await p.evaluate(() => el(900).focus({ preventScroll: true })); for (let k = 0; k < 4; k++) { await p.keyboard.press('ArrowUp'); await p.waitForTimeout(60) } }
    if (how === 'finger') { const t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x, y: r.y + y }] }); await t('touchStart', 100); for (let k = 1; k <= 8; k++) { await t('touchMove', 100 + k * 18); await p.waitForTimeout(14) } await p.waitForTimeout(60); await t('touchEnd') }
    if (how === 'code') await p.evaluate(() => new Promise((r) => setTimeout(() => { b().scrollTop -= 200; r() }, 7)))
    if (how === 'view') { want = 10; await p.evaluate(() => new Promise((r) => setTimeout(() => { el(10).scrollIntoView({ block: 'center' }); r() }, 7))) }
    if (how === 'smooth') { want = 10; await p.evaluate(() => new Promise((r) => setTimeout(() => { el(10).scrollIntoView({ block: 'center', behavior: 'smooth' }); r() }, 7))) }
    if (how === 'button') { want = 10; const q = await p.evaluate(() => { document.querySelector('#go')?.remove(); const g = document.createElement('button'); g.id = 'go'; g.textContent = 'found'; g.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99'; g.onclick = () => el(10).scrollIntoView({ block: 'center' }); document.body.append(g); return 1 }); await p.mouse.click(20, 14) }
    if (how === 'enter') { want = 10; await p.evaluate(() => { document.querySelector('#go')?.remove(); const g = document.createElement('input'); g.id = 'go'; g.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99'; g.onkeydown = (e) => e.key === 'Enter' && el(10).scrollIntoView({ block: 'center' }); document.body.append(g); g.focus({ preventScroll: true }) }); await p.keyboard.press('Enter') }
    await p.waitForTimeout(1100 * K)
    const [g, off, f, at] = await p.evaluate((q) => { clearInterval(words); return [gap(), q == null ? 0 : y(q) + el(q).offsetHeight / 2 - b().clientHeight / 2, from, b().scrollTop] }, want)
    const fine = want === null ? g > 40 : Math.abs(off) < 60
    good += fine; l.push(Math.round(g) + (fine ? '' : '!'))
  }
  return [good === N, good + ' of ' + N + ' stay; from the end: ' + l.join(' ')]
}
`
const m = new module.constructor(T + 'will-in.cjs', module); m.filename = T + 'x.cjs'; m.paths = module.paths.concat(require.main.paths, [T + 'node_modules', '/home/user/liquid-glass/.work/node_modules', '/home/user/liquid-glass/node_modules'])
m._compile(head + mine + tail, T + 'x.cjs')
