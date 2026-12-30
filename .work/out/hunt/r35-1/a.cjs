process.env.DIR = __dirname; const lib = require('../../../tools/scenes.cjs')
lib.run('main', ['one'], async ({ open, settle }) => { const p = await open('one/Font', { nogl: true, height: 900 }); await p.locator('#f1 input').first().click(); await settle(p, 600)
  console.log(await p.evaluate(() => { const o = [...document.querySelectorAll('[role=option]')].find((e) => /Helvetica/.test(e.textContent)), b = o.getBoundingClientRect(); return [2, 4, 6, 8, 10, 12, 14, 16, 20, 30].map((d) => { const e = document.elementFromPoint(b.right - d, b.top + 20); return d + ' ' + e.tagName + ' ' + String(e.className).slice(0, 80) }).join('\n') }))
  await p.mouse.wheel(0, 0); await p.done() })
