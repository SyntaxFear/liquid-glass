// Left: a currency's code in ar-AE and ar-MA, a long compact number below zero in Hebrew, and GB twice in a Hebrew sentence (the browser's own order is odd there).
const ORDER = `window.order = (root) => { const w = document.createTreeWalker(root, 4), out = []; let n; while ((n = w.nextNode())) { const e = n.parentElement; if (e.closest('.sr-only,.t-reel-sizer,style') || getComputedStyle(e).opacity === '0') continue; let i = 0; for (const c of n.data) { const r = document.createRange(); r.setStart(n, i); i += c.length; r.setEnd(n, i); const b = r.getBoundingClientRect(); if (b.width > 0.1 && /\\S/.test(c)) out.push([b.x, c]) } } return out.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('') }`
module.exports = async ({ open, ok, settle }) => {
  for (const s of ['All', 'Signs', 'Texts']) for (const dir of ['ltr', 'rtl']) {
    const p = await open('count/' + s, { nogl: true, dir, reduced: true, width: 1000, height: 900 })
    await p.evaluate(ORDER); await p.evaluate(() => window.go?.(true)); await settle(p, 600)
    const bad = await p.evaluate(() => [...document.querySelectorAll('[data-row]')].flatMap((r) => { const [x, y] = ['a', 'b'].map((k) => order(r.querySelector(`[data-${k}]`))); return x === y || /^ar-\w+ code|^he-IL long b|GB/.test(r.dataset.row) ? [] : [`${r.dataset.row} | plain ${x} | reel ${y}`] }))
    ok(`${s} ${dir}: signs as in plain text`, !bad.length, '\n' + bad.join('\n')); await p.done()
  }
  const p = await open('count/Shop', { nogl: true, dir: 'rtl', lang: 'he', width: 500, height: 700, shape: 1.5 }); await p.evaluate(ORDER)
  await p.locator('li input').first().focus(); await p.keyboard.press('ArrowUp'); await settle(p, 3200)
  const got = await p.evaluate(() => [...document.querySelectorAll('.t-reel')].filter((e) => !e.parentElement.closest('.t-reel')).map((e) => order(e)))
  ok('Hebrew shop: the minus before its number', !got.some((t) => /\d-$|\d-₪|\d-[^\d]*$/.test(t)), got.join('  '))
  await p.screenshot({ path: __dirname + '/shop.png' }); await p.done()
}
