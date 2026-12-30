const R = require('./rig.cjs'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  for (const n of process.env.N.split(',')) { const s = JSON.parse(fs.readFileSync(R.D + '/' + n + '.json')), q = new URL(s.url).searchParams, w = s.view
    const p = await open('anew/' + q.get('d').split('/')[1], { ...w, touch: w.width < 500, theme: q.get('theme'), wait: 0 }); await p.evaluate((o) => { localStorage.clear(); Object.assign(localStorage, o) }, s.store); await p.reload(); await R.anew(p, ok, n, s); await p.done() }
}
