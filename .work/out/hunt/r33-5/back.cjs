// What it stands in goes away and comes back (the page holds the value, and not), a new key; and shown again after display:none
module.exports = async ({ open, ok, settle }) => {
  const p = await open('back/Back', { nogl: !process.env.GL, width: 1000, height: 1400 })
  const names = process.env.ONLY?.split(',') ?? await p.evaluate(() => backs)
  for (const n of names) { await p.evaluate((n) => back({ name: n, on: true, hide: false, fresh: 0 }), n); await settle(p, 1200)
    const see = () => p.evaluate(() => [...document.querySelectorAll('[data-side]')].map((s) => { const v = [...s.querySelectorAll('input:not([type=radio]),textarea')].filter((x) => x.type !== 'hidden' || x.name || x.dataset.gradient !== undefined).map((x) => x.value).join('¦'); const c = [...s.querySelectorAll('[aria-checked=true],[aria-selected=true],[aria-pressed=true],input:checked')].map((x) => (x.getAttribute('aria-label') ?? x.innerText ?? x.value ?? '').trim().slice(0, 20)).join('¦'); return s.innerText.replace(/\s+/g, ' ').slice(0, 90) + ' # ' + v + ' # ' + c }))
    const a = await see(); await p.evaluate(() => back({ set: 1 })); await settle(p, 900); const b = await see(); await p.evaluate(() => back({ on: false })); await settle(p, 100); await p.evaluate(() => back({ on: true })); await settle(p, 1300); const c = await see()
    await p.evaluate(() => back({ hide: true })); await settle(p, 200); await p.evaluate(() => back({ set: 2 })); await settle(p, 300); await p.evaluate(() => back({ hide: false })); await settle(p, 900); const d = await see(); const boxes = await p.evaluate(() => [...document.querySelectorAll('[data-side]')].map((x) => { const r = x.firstElementChild?.getBoundingClientRect(); return r ? Math.round(r.width) + 'x' + Math.round(r.height) : '-' }))
    ok(`${n}: held stays, own begins anew`, b[0] === c[0] && c[1] === a[1], `\n   first ${a}\n   set ${b}\n   back ${c}\n   hidden, set 2, shown ${d} ${boxes}`)
  }
  await p.done()
}
