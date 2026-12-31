module.exports = async (x) => { const { open, ok, settle } = x
  const p = await open('repair/Repair', { nogl: true, width: 1280, height: 860, wait: 900 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await b('Take one in').click(); await settle(p, 900)
  await b('Take in', { exact: true }).click(); await settle(p, 900)
  const at = () => p.evaluate(() => { const i = document.querySelector('[name=serial]') ?? [...document.querySelectorAll('[role=dialog] input')][2]; let e = i; while (e && !(e.scrollHeight > e.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; const k = [...document.querySelectorAll('[role=dialog] button')].find((x) => /^[1q]$/.test(x.textContent)); return { top: e?.scrollTop, field: Math.round(i.getBoundingClientRect().y), key: k && Math.round(k.getBoundingClientRect().y) } })
  await b('123').click(); await settle(p, 400)
  const f = p.getByRole('textbox', { name: 'Serial number' }), r = await f.boundingBox(); await p.mouse.click(r.x + 50, r.y + 10); await settle(p, 300); console.log('focused', await at())
  for (const c of '01112222') { const k = await p.locator('[role=dialog]').getByRole('button', { name: c, exact: true }).boundingBox(); await p.mouse.click(k.x + 5, k.y + 5); await settle(p, 250); console.log(c, await at()) }
  await p.done() }
