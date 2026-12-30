process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
lib.run('main', ['zlc'], async ({ open, settle }) => {
  for (const touch of [false, true]) {
    let p = await open('zlc/Zone', { nogl: true, touch, width: 390, height: 700 }); const f = p.getByRole('combobox', { name: 'Time zone' }), r = await f.boundingBox(), cy = r.y + r.height / 2; console.log('input', JSON.stringify(r))
    for (let x = 18; x < 306; x += 13) { await p.evaluate(() => { window.said = [] }); touch ? await p.touchscreen.tap(x, cy + (x % 2 ? 14 : -14)) : await p.mouse.click(x, cy + (x % 2 ? 14 : -14)); await settle(p, 350); const o = await p.getByRole('listbox').count(), v = await f.inputValue(), a = await p.evaluate(() => document.activeElement.tagName); await p.keyboard.press('Escape'); await settle(p, 250); if (!v) { await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 150) } process.stdout.write(`${x}:${o ? 'open' : '-'}${v ? '' : ' cleared'} ${a} | `); await p.evaluate(() => document.activeElement.blur()) }
    console.log(); await p.done()
    p = await open('zlc/Card', { nogl: true, touch, width: 800, height: 500 }); for (const y of [63, 80, 97]) { const row = []; for (let x = 20; x < 526; x += 22) { await p.evaluate(() => document.activeElement.blur()); touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 30); row.push(await p.evaluate(() => (document.activeElement.autocomplete ?? 'body').slice(-4))) } console.log(row.join(' ')) } await p.done()
  }
})
