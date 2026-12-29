// what opens stays in sight and whole, in every place
const fs = require('fs'); module.exports = async ({ open, ok }) => { const js = fs.readFileSync(__dirname + '/aud.js', 'utf8'), seen = {}
  const sel = { hotspot: '[data-glass-hotspot] button', month: '[data-month-field] button', island: '[aria-haspopup=dialog]', address: 'input' }
  for (const [width, height] of [[1280, 800], [390, 700]]) { const p = await open('lab/Lab', { nogl: true, width, height, wait: 300 }); await p.addScriptTag({ content: js })
    for (const c of ['hotspot', 'month', 'island']) for (const place of ['page', 'side', 'dialog', 'sheet', 'corner', 'grid3', 'tab']) for (const l of ['de', 'ka', 'ar']) { if (place === 'corner' && c === 'island') continue
      await p.evaluate((x) => window.go(x), { c, p: place, l, full: place !== 'corner' }); await p.waitForTimeout(place === 'dialog' || place === 'sheet' ? 700 : 150); if (place === 'tab') { await p.getByText('Two', { exact: true }).first().click(); await p.waitForTimeout(200) }
      const n = await p.locator(sel[c]).count(); for (let i = 0; i < Math.min(n, 2); i++) { try { await p.locator(sel[c]).nth(i).click({ timeout: 3000 }) } catch (e) { (seen['no click'] ??= []).push(`${width}/${c}/${place}/${l}/${i}`); continue } await p.waitForTimeout(650)
        const r = await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog]')].pop(); if (!d) return ['nothing open']; const b = d.getBoundingClientRect(), o = []; if (b.left < -1 || b.top < -1 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1) o.push(`out of sight ${[b.left, b.top, b.right, b.bottom].map(Math.round)}`); return [...o, ...audit().filter((x) => /WIDER|TORN|CUT/.test(x))] })
        for (const f of r) (seen[f] ??= []).push(`${width}/${c}/${place}/${l}/${i}`); await p.keyboard.press('Escape'); await p.waitForTimeout(350) } } await p.done() }
  for (const k in seen) console.log('·', k, '→', seen[k].length, seen[k].slice(0, 6).join(' ')) }
