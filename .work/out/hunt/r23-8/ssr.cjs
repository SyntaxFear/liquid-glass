process.env.DIR = __dirname
const S = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), names = require('./demos.json')
const [from, to] = [+process.argv[2], +process.argv[3]]
S.run('main', ['demos'], async ({ open, html }) => {
  const t0 = Date.now()
  if (!from) for (const n of names) { const h = html['demos/' + n]; if (!h || h.startsWith('ERROR')) console.log('SERVER', n, String(h).slice(0, 300)) }
  let i = from
  await Promise.all([1, 2, 3].map(async () => { while (i < to && i < names.length && Date.now() - t0 < 110000) { const n = names[i++]; let p; try { p = await open('demos/' + n, { nogl: true, ssr: true, quiet: true, wait: 500, zone: 'America/Los_Angeles' }); const e = [...p.errs, ...await p.evaluate(() => window.errs)]; if (e.length) console.log(n, [...new Set(e)].join(' || ').replace(/\s+/g, ' ').slice(0, 5000)) } catch (x) { console.log(n, 'X', x.message.slice(0, 200)) } await p?.done() } }))
  console.log('next', i, 'of', names.length)
}, { ssr: true })
