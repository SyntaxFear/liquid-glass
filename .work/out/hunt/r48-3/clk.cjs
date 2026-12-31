module.exports = async (x) => { const { open, ok, settle } = x, { act } = require('./lib.cjs')(x)
  const p = await open('a/Clocks', { nogl: true })
  const read = () => p.evaluate(() => [...document.querySelectorAll('time')].map((t) => { const r = t.parentElement; const a = [...r.querySelectorAll('[data-clock-hand]')].map((h) => ((+h.style.rotate.replace('deg', '') % 360) + 360) % 360).map((n) => Math.round(n)); return t.textContent.trim() + ' ' + a.join('/') }).join(' | '))
  const right = async (w) => { const bad = await p.evaluate(() => [...document.querySelectorAll('time')].filter((t) => { const hs = [...t.parentElement.querySelectorAll('[data-clock-hand]')].map((h) => ((+h.style.rotate.replace('deg', '') % 360) + 360) % 360), m = /(\d+):(\d+)/.exec(t.textContent); const h = (+m[1] % 12) * 30 + m[2] / 2, mi = +m[2] * 6; const d = (a, b) => Math.abs(((a - b + 540) % 360) - 180); return d(hs[0], h) > 1 || d(hs[1], mi) > 6.1 }).length); ok(w, bad === 0, await read()) }
  await right('now')
  for (const n of ['Late', 'New year', 'Late', 'Now', 'New year', 'Now']) { await p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first().click(); await settle(p, 350); await right(n) }
  for (const z of ['Lisbon', 'New York', 'Lisbon', 'Tbilisi']) { await p.getByRole('button', { name: /Zone/ }).click(); await settle(p, 400); await p.getByRole('menuitem', { name: z }).click(); await settle(p, 400); await right(z); }
  for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Turn', exact: true }).click(); await settle(p, 900); await right('turned ' + i) }
  const h = p.locator('[aria-label=Places] [role=listitem], [aria-label=Places] li').first(); console.log(await p.locator('[aria-label=Places]').evaluate((e) => e.outerHTML.slice(0, 500)))
  const btn = p.locator('[aria-label=Places] button').first(); await btn.focus().catch(() => {}); await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await settle(p, 500); await right('sorted'); console.log((await p.locator('[aria-label=Places]').innerText()).replace(/\n/g, ' '))
  for (let i = 0; i < 2; i++) { await p.getByRole('button', { name: 'Large' }).click(); await settle(p, 500); await right('dialog ' + i); await p.keyboard.press('Escape'); await settle(p, 400) }
  await p.done(); const g = await open('a/Clocks', { width: 500, height: 800, theme: 'dark' }); await g.getByRole('button', { name: 'Turn', exact: true }).click(); await settle(g, 1500); await g.screenshot({ path: __dirname + '/pic/clk.png' }); await g.done()
}
