const P = (o) => encodeURIComponent(JSON.stringify(o))
module.exports = async ({ open, ok }) => {
  const S = (process.env.S ?? 'tl,eq,xy,bat,sto,lead,org,book,coup,clock,joy').split(','), eq = (n, a, b) => ok(n, JSON.stringify(a) === JSON.stringify(b), JSON.stringify(a) + ' want ' + JSON.stringify(b))
  const live = async (c, o = {}, q = '') => { const p = await open(`one/Live&c=${c}&p=${P({ [c]: o })}${q}`, { nogl: true, wait: 500 }); p.put = async (n, ms = 900) => { await p.evaluate((n) => window.put(n), n); await p.waitForTimeout(ms) }; return p }
  const o = (l) => l.map((v) => ({ value: v, label: v.toUpperCase() }))
  if (S.includes('tl')) {
    const sides = (p) => p.evaluate(() => ['from', 'to'].map((s) => [...document.querySelectorAll(`[data-transfer=${s}] [role=option]`)].map((e) => e.textContent).join(',')))
    const p = await live('transfer-list', { options: o(['a', 'b', 'c']), value: ['a'], defaultValue: undefined, name: 'n' }, '&mode=hold')
    eq('tl start', await sides(p), ['B,C', 'A'])
    await p.put({ options: o(['x', 'y', 'z', 'w']), value: ['x', 'w'] }); eq('tl longer', await sides(p), ['Y,Z', 'X,W']); eq('tl form', await p.evaluate(() => sent()), 'n=x&n=w')
    await p.put({ options: [], value: [] }); eq('tl none', (await sides(p)), ['', ''])
    await p.put({ options: o(['a', 'b']), value: ['b'] }); eq('tl back', await sides(p), ['A', 'B'])
    await p.locator('[data-transfer=from] [role=option]').dblclick(); await p.waitForTimeout(500); eq('tl moved', await sides(p), ['', 'A,B'])
    await p.put({ disabled: true, value: ['a'] }); eq('tl off', await sides(p), ['B', 'A']); await p.done()
    for (const mode of ['late', 'refuse']) { const p = await live('transfer-list', { options: o(['a', 'b', 'c']), value: ['a'], defaultValue: undefined }, '&mode=' + mode); await p.locator('[data-transfer=from] [role=option]').first().dblclick(); await p.waitForTimeout(1200); eq('tl ' + mode, await sides(p), mode === 'late' ? ['C', 'A,B'] : ['B,C', 'A']); await p.done() }
  }
  if (S.includes('eq')) {
    const v = (p) => p.evaluate(() => [...document.querySelectorAll('input[type=range]')].map((i) => +i.value))
    const tops = (p) => p.evaluate(() => document.querySelectorAll('[aria-hidden] .bg-white').length)
    const p = await live('equalizer', { value: [1, 2, 3], bands: ['a', 'b', 'c'], defaultValue: undefined, name: 'e' }, '&mode=hold')
    eq('eq', await v(p), [1, 2, 3]); await p.put({ bands: ['a', 'b', 'c', 'd', 'e'], value: [5, 4, 3, 2, 1] }); eq('eq longer', [await v(p), await tops(p)], [[5, 4, 3, 2, 1], 5])
    await p.put({ min: 0, max: 100, value: [50, 100, 0, 20, 10] }); eq('eq limits', await v(p), [50, 100, 0, 20, 10])
    await p.locator('input[type=range]').last().focus(); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(300); eq('eq key', await v(p), [50, 100, 0, 20, 11])
    await p.put({ bands: ['z'], value: [7] }); eq('eq one', [await v(p), await p.evaluate(() => document.activeElement.tagName)], [[7], 'BODY'])
    await p.put({ bands: [], value: [] }); eq('eq none', await v(p), []); await p.put({ bands: ['a', 'b'], value: [9, 8], disabled: true }); eq('eq back', await v(p), [9, 8])
    await p.put({ disabled: false, value: [1, 1] }); const b = await p.locator('input[type=range]').first().evaluate((e) => { const r = e.closest('[dir=ltr]').getBoundingClientRect(); return [r.x, r.y, r.width, r.height] })
    await p.mouse.move(b[0] + b[2] * 0.25, b[1] + 60); await p.mouse.down(); await p.mouse.move(b[0] + b[2] * 0.25, b[1] + 20, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(300); const x = await v(p); ok('eq drag', x[0] > 80 && x[1] === 1, JSON.stringify(x)); await p.done()
  }
  if (S.includes('xy')) {
    const v = (p) => p.evaluate(() => [...document.querySelectorAll('input[type=range]')].map((i) => +i.value)), words = (p) => p.evaluate(() => document.querySelector('main form [aria-hidden]').innerText.replace(/\s+/g, ' '))
    const p = await live('xy-pad', { value: { x: 10, y: 20 }, defaultValue: undefined }, '&mode=hold')
    await p.put({ x: { min: -1, max: 1, step: 0.1, label: 'Pan' }, value: { x: 0.5, y: 90 } }); eq('xy', await v(p), [0.5, 90]); console.log(await words(p))
    await p.put({ x: { min: 1000, max: 2000, label: 'Hz' }, y: { min: 0, max: 5 }, value: { x: 1500, y: 2 } }); eq('xy2', await v(p), [1500, 2]); console.log(await words(p))
    await p.locator('input[type=range]').first().focus(); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); eq('xy keys', await v(p), [1501, 3])
    await p.put({ disabled: true, value: { x: 1000, y: 0 } }); eq('xy off', await v(p), [1000, 0]); await p.done()
    const r = await live('xy-pad', { value: { x: 10, y: 20 }, defaultValue: undefined }, '&mode=refuse'); await r.locator('input[type=range]').first().focus(); await r.keyboard.press('ArrowRight'); await r.waitForTimeout(700); eq('xy refuse', await v(r), [10, 20]); await r.done()
    const u = await live('xy-pad', {}); await u.put({ x: { min: 0, max: 20 } }); eq('xy uncontrolled limits', await v(u), [20, 60]); console.log(await words(u)); await u.locator('input[type=range]').first().focus(); await u.keyboard.press('ArrowLeft'); await u.waitForTimeout(300); eq('xy from there', await v(u), [19, 60]); await u.done()
  }
  if (S.includes('bat')) { const p = await live('battery', { size: 'lg', tube: false }); const say = () => p.evaluate(() => { const m = document.querySelector('[role=meter]'); return [m.getAttribute('aria-valuetext'), document.querySelector('[data-battery-charge]').style.transform, m.innerText.replace(/\s+/g, ' ')] })
    for (const n of [{ value: 0.5, max: 1 }, { value: null }, { value: 1, charging: true }, { value: 5, max: 50, charging: false, low: 5 }, { value: 100, max: 100, low: undefined }]) { await p.put(n); console.log('bat', JSON.stringify(n), JSON.stringify(await say())) } await p.done() }
  if (S.includes('sto')) { const p = await live('storage-meter', { tube: false }); const say = () => p.evaluate(() => [document.querySelector('[role=meter]').getAttribute('aria-valuetext'), [...document.querySelectorAll('[data-storage-part]')].map((e) => e.style.left + '+' + e.style.width + getComputedStyle(e).backgroundColor), document.querySelector('ul')?.innerText.replace(/\s+/g, ' '), document.querySelector('main form').innerText.split('\n')[1]])
    const d = (...a) => a.map((v, i) => ({ label: 'L' + i, value: v }))
    for (const n of [{ data: d(1e9, 2e9, 3e9, 4e9, 5e9, 6e9, 7e9, 8e9), max: 64e9 }, { data: d(5e8), max: 1e9 }, { data: [], max: 1e9 }, { data: d(3e9, 3e9), max: 4e9 }, { max: 0 }, { data: d(1, 2), max: 4 }]) { await p.put(n, 1700); console.log('sto', JSON.stringify(await say())) } await p.done() }
  if (S.includes('lead')) { const p = await live('leaderboard'); const say = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-leader]')].map((e) => e.dataset.glassLeader + (e.closest('ol') ? '^' : '') + (e.getAnimations().length ? '~' : '')).join(' ') + ' | ' + document.querySelector('[data-slot=leaderboard]').innerText.replace(/\s+/g, ' '))
    const it = (...a) => a.map((s, i) => ({ id: 'p' + i, name: 'N' + i, score: s, me: i === 0 }))
    for (const n of [{ items: it(1, 5, 3, 9, 7), max: 3 }, { max: 1 }, { max: 0 }, { items: it(5, null, null), max: undefined }, { items: [] }, { items: it(3, 2, 1, 0), goodWhen: 'down' }, { podium: false, items: it(3, 3, 1) }, { podium: true, goodWhen: 'up', max: 2 }]) { await p.put(n, 900); console.log('lead', JSON.stringify(await say())) } await p.done() }
  if (S.includes('org')) { const p = await live('org-chart', { value: 'yuki', expanded: ['ana', 'mateo'] }, '&mode=hold'); const say = () => p.evaluate(() => { const c = [...document.querySelectorAll('[data-card]')], z = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y)] }; return { cards: c.filter((e) => getComputedStyle(e.closest('[role=group]') ?? e).opacity !== '0').map((e) => e.dataset.card + z(e)), on: document.querySelector('[aria-selected=true]')?.getAttribute('data-value') ?? [...document.querySelectorAll('[aria-selected=true]')].map((e) => e.innerText.split('\n')[1]), lit: [...document.querySelectorAll('[data-on]')].map((e) => e.dataset.line), nolines: [...document.querySelectorAll('path[data-line]')].filter((e) => !e.getAttribute('d')).length } })
    const T = (v, ...k) => ({ value: v, label: v.toUpperCase(), children: k.length ? k : undefined })
    for (const n of [{}, { items: [T('ceo', T('a', T('a1'), T('a2')), T('b', T('b1')), T('c'))], value: 'b1', expanded: ['ceo', 'b'] }, { items: [T('x'), T('y')], value: 'y', expanded: [] }, { items: [], value: null }, { items: [T('ceo', T('a', T('a1')), T('b'))], value: 'a1', expanded: ['ceo', 'a'] }, { value: null, expanded: [] }]) { await p.put(n, 1100); console.log('org', JSON.stringify(await say())) } await p.screenshot({ path: '/tmp/r32-1-org.png' }); await p.done() }
}
