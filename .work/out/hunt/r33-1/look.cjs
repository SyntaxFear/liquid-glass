// Pictures with the real glass, light and dark, each in use. S=
const { J } = require('./mid.cjs'); const fs = require('fs')
const USE = { treemap: 'treemap keys', heatmap: 'heatmap keys', gantt: 'gantt lifted', hotspot: 'hotspot open', scanning: 'scanner runs', code: 'code typed', font: 'font open', draw: 'draw line', spotglass: null, icon: 'icon opens', stack: 'stack drag', keys: 'keys listens', lyrics: 'lyrics goes', ticket: null, heatdays: null }
module.exports = async (x) => {
  const jobs = process.env.S.split(',').flatMap((c) => ['light', 'dark'].map((t) => [c, t])); fs.mkdirSync(__dirname + '/p', { recursive: true })
  const one = async ([c, t]) => { const p = await x.open(`kit1/Scene&c=${c}`, { theme: t, width: 700, height: 480, timeout: 60000 }); await p.waitForTimeout(5000); try { if (USE[c]) await J[USE[c]][1](p); if (c === 'spotglass') await p.mouse.move(120, 130); await p.waitForTimeout(7000); await p.screenshot({ path: `${__dirname}/p/${c}-${t}.png`, timeout: 60000 }) } catch (e) { x.ok(c + t, false, e.message.slice(0, 200)) } await p.mouse.up(); await p.done() }
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await one(jobs.shift()) }))
}
