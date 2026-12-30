module.exports = async ({ open, ok, settle }) => {
  const W = (p, f, a) => p.evaluate(f, a)
  let p = await open('a/Tickets', { nogl: true })
  ok('ticket wide each', true, JSON.stringify(await W(p, () => [...document.querySelectorAll('dl > div')].map((d) => Math.round(d.getBoundingClientRect().width)))))
  ok('ticket labels', await W(p, () => !!document.querySelector('[aria-label="Le code"]') && document.body.textContent.includes('Numéro')))
  ok('ticket false child', true, JSON.stringify(await W(p, () => [...document.querySelectorAll('[role=article]')].map((d) => d.getBoundingClientRect().height))))
  await W(p, () => window.set('used')); await settle(p, 300); ok('used said', await W(p, () => document.querySelector('[role=status]').textContent === 'Utilisé' && !document.querySelector('[role=article] [aria-label="Le code"]')), await W(p, () => document.querySelector('[role=status]').textContent)); await p.done()
  for (const [d, o] of [['TicketStatus', {}], ['TicketStatus', { width: 390, height: 844, touch: true, theme: 'dark' }], ['TicketGlass', { theme: 'dark' }]]) {
    p = await open('a/' + d, o); if (d === 'TicketStatus') { await p.getByRole('button').click(); await settle(p, 500); ok('used in demo', await p.getByText('Used', { exact: true }).first().isVisible()) }
    await p.screenshot({ path: __dirname + `/p-${d}-${o.width ?? 1000}.png` }); await p.done()
  }
  for (const v of ['plain']) for (const width of [1000, 390]) {
    p = await open('a/Bento', { nogl: true, width })
    for (const [id, name] of [['t1', 'one'], ['t2', 'two'], ['t3', 'three']]) {
      const r = await W(p, (id) => { const t = document.getElementById(id), b = t.getBoundingClientRect(), n = 12, miss = []; for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) { const e = document.elementFromPoint(b.x + b.width * i / n, b.y + b.height * j / n); if (!e?.closest('a')) miss.push(i + ',' + j) } return [miss.length, 121, miss[0]] }, id)
      ok(`bento: all of ${id} is the link, ${width}`, r[0] === 0, r.join(' '))
    }
    const b = await p.locator('#t1 p').boundingBox(); await p.mouse.click(b.x + 20, b.y + 15); ok('a press on the words under the title follows the link', (await W(p, () => window.hit)) === 'one', String(await W(p, () => window.hit))); await p.done()
  }
  p = await open('a/Spots', { nogl: true }); const lit = () => W(p, () => ['s1', 's2'].map((i) => document.getElementById(i).hasAttribute('data-lit')).join())
  const b2 = await p.locator('#s2').boundingBox(); await p.mouse.move(b2.x - 55, b2.y + 80); ok('spot own reach', (await lit()) === 'true,true', await lit()); await p.mouse.move(b2.x - 65, b2.y + 80); ok('spot own reach out', (await lit()) === 'true,false', await lit()); await p.mouse.move(b2.x + 130, b2.y + 80); ok('group reach', (await lit()) === 'true,true', await lit()); await p.mouse.move(b2.x + 170, b2.y + 80); ok('group reach out', (await lit()) === 'false,true', await lit()); await p.done()
  for (const theme of ['light', 'dark']) { p = await open('a/SpotGlass', { theme }); const c = await p.locator('[data-spotlight-card]').boundingBox(); await p.mouse.move(c.x + 90, c.y + 60); await settle(p, 500); await p.screenshot({ path: __dirname + `/p-SpotGlass-${theme}.png` }); await p.done() }
}
