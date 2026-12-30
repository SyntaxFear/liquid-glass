module.exports = async ({ open, ok, settle }) => {
  let p
  for (const width of [360, 700, 1280]) {
    p = await open('doc1/Boxes', { nogl: true, width, height: 1400, quiet: true }); await settle(p, 500)
    const r = await p.evaluate(() => [...document.querySelectorAll('[data-s]')].map((s) => { const b = s.getBoundingClientRect(); return s.dataset.s + ' [' + b.width + '] ' + [...s.children].map((c) => { const q = c.getBoundingClientRect(), m = getComputedStyle(c); return `${c.dataset.k ?? c.dataset.slot}:${Math.round(q.left - b.left)}+${Math.round(q.width)}/m${m.margin}` }).join('  ') }).join('\n'))
    console.log(width, 'over', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); console.log(r); await p.done()
  }
  p = await open('doc1/Down', { nogl: true, quiet: true })
  await p.route('**/f/**', (r) => { const u = r.request().url(); if (/gone/.test(u)) return r.fulfill({ status: 404, body: '<h1>no</h1>' }); r.fulfill({ status: 200, body: 'x'.repeat(5000), headers: /named/.test(u) ? { 'content-disposition': "attachment; filename=\"plain.pdf\"; filename*=UTF-8''M%C3%A4rz%20%E2%82%AC.pdf" } : {} }) })
  const names = []; p.on('download', (d) => names.push(d.suggestedFilename()))
  ok('no address: disabled', await p.getByRole('button', { name: 'Later' }).isDisabled())
  await p.getByRole('button', { name: 'address' }).click()
  for (const n of ['Named', 'Tail', 'Own', 'Gone', 'Later', 'Nothing', 'Sync', 'Resp']) { await p.getByRole('button', { name: n, exact: true }).click(); await settle(p, 500) }
  await settle(p, 800); console.log(names.join(' ; '), '\n', await p.textContent('[data-out]'), '\n', await p.locator('button').allInnerTexts()); await p.done()
  p = await open('doc1/Watch', { nogl: true, quiet: true }); const out = () => p.textContent('[data-out]')
  await p.getByRole('button', { name: 'outside' }).click(); await settle(p, 1000); console.log(await out(), await p.getByRole('timer').allInnerTexts())
  const k = p.getByRole('group', { name: 'Kept' }).or(p.locator('[aria-label=Kept]')).first()
  await k.getByRole('button', { name: 'Lap' }).click(); console.log(await out()); await k.getByRole('button', { name: 'Stop' }).click(); await settle(p, 300); console.log(await out(), (await k.innerText()).replace(/\n/g, ' '))
  await p.getByRole('button', { name: 'drop' }).click(); await settle(p, 500); console.log(await out(), (await k.innerText()).replace(/\n/g, ' '))
  await k.getByRole('button', { name: 'Reset' }).click(); await settle(p, 500); console.log(await out(), (await k.innerText()).replace(/\n/g, ' ')); await p.done()
  p = await open('doc1/Json', { nogl: true, height: 1600, quiet: true }); console.log((await p.locator('body').ariaSnapshot()).slice(0, 5200)); await p.done()
}
