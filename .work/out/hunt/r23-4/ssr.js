// node ssr.js : server HTML of the scenes of a and b and of all demos of the list, hydrated.
process.env.DIR = __dirname
const S = require('../../../tools/scenes.cjs')
const demos = require('fs').readdirSync(__dirname + '/../../../../src/docs/demos').filter((f) => /^glass-(icon-picker|code-editor|world-clock|battery|scatter-plot|leaderboard|app-switcher|hold-button|bento-grid|pricing-table|hotspot|onboarding-checklist|playlist|pdf-viewer)-/.test(f))
require('fs').writeFileSync(__dirname + '/s.tsx', demos.map((f, i) => `import D${i} from '@/docs/demos/${f.slice(0, -4)}'\nexport const ${f.slice(6, -4).replace(/-/g, '_')} = () => <D${i} />`).join('\n') + `\nexport { All, Leader } from './a'\nexport { Speech, Loads } from './b'\n`)
S.run('main', ['s', 'a', 'b'], async ({ open, ok, html, settle }) => {
  for (const d of Object.keys(html).filter((k) => k.startsWith('s/'))) {
    if (html[d].startsWith('ERROR')) { ok(d + ' server', false, html[d].slice(0, 400)); continue }
    const p = await open(d, { nogl: true, ssr: true, wait: 0, lang: 'de', zone: 'Asia/Tokyo' }); const h0 = await p.evaluate(() => document.querySelector('#root').getBoundingClientRect().height); await settle(p, 900); const [h, e] = await p.evaluate(() => [document.querySelector('#root').getBoundingClientRect().height, window.errs]); ok(d + ' hydrates', !e.length && !p.errs.length && Math.abs(h - h0) < 2, JSON.stringify([h0, h, e, p.errs]).slice(0, 700)); await p.done()
  }
}, { ssr: true }).catch((e) => console.log('ERR', e.message))
