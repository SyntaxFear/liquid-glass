const S = process.env.S ?? 'Search'
module.exports = async ({ open, ok }) => {
  for (const way of [1, 2]) {
    const p = await open('v/'+S, { nogl: true })
    const n = () => p.locator('li[data-index]').count()
    ok('first page', (await n()) > 5, await n())
    const type = async (t) => { await p.getByLabel('Search').fill(t); await p.waitForTimeout(1300); return `${await n()} rows, ${(await p.locator('main').first().innerText()).slice(0, 60).replace(/\n/g, '|')}, asked ${await p.evaluate(() => calls.join(' '))}` }
    let s = await type('ana'); ok('ana', (await n()) > 5, s)
    s = await type('zzz'); ok('zzz none', (await n()) === 0, s)
    s = await type('zz'); console.log('   zz', s)
    s = await type('ben'); ok('after none, ben is found', (await n()) > 5, s)
    await p.done()
  }
}
const was = module.exports
module.exports = async (x) => {
  await was(x)
  const { open, ok } = x
  const p = await open('v/'+S, { nogl: true })
  await p.getByLabel('Search').pressSequentially('ben', { delay: 120 }); await p.waitForTimeout(1500)
  ok('ben typed letter by letter is found', (await p.locator('li[data-index]').count()) > 5, `${(await p.locator('main').first().innerText()).slice(0, 60)}, asked ${await p.evaluate(() => calls.join(' '))}`)
  await p.done()
  const w = await open('v/'+S, { nogl: true, wait: 100 })
  await w.getByLabel('Search').pressSequentially('n', { delay: 120 }); await w.waitForTimeout(1500)
  ok('one letter while the first page is still coming', (await w.locator('li[data-index]').count()) > 5, `${(await w.locator('main').first().innerText()).slice(0, 60)}, asked ${await w.evaluate(() => calls.join(' '))}`)
  await w.done()
}
