module.exports = async ({ open, ok }) => {
  const p = await open('Zero', { nogl: true, height: 1000 }); const w = (n) => p.waitForTimeout(n)
  for (const k of ['a', 'b', 'c', 'd', 'e', 'f']) {
    const t = await p.locator(`[data-k=${k}] [data-slot=slider-track]`).boundingBox(); const y = t.y + t.height / 2, texts = new Set()
    await p.mouse.move(t.x + 14, y); await p.mouse.down(); for (let x = 14; x <= t.width; x += 5) { await p.mouse.move(t.x + x, y); if (x % 20 < 5) { await w(20); texts.add(await p.locator(`[data-k=${k}]`).innerText().then((s) => s.replace(/\s+/g, ' ')) ) } } await p.mouse.up()
    const vs = await p.evaluate((k) => [...new Set(window.S[k])], k); console.log(k, vs.join(' ').slice(0, 300)); ok(`${k}: no -0, no long tail`, !vs.some((v) => v === '-0' || v.length > 6), vs.filter((v) => v === '-0' || v.length > 6).join(' '))
  }
  const zero = async (k, name) => { await p.locator(`[data-k=${k}] [data-slot=slider-track]`).evaluate((e) => e.querySelector('input').focus()); const seen = []; for (let i = 0; i < 12; i++) { await p.keyboard.press(k === 'knob' ? 'PageUp' : 'ArrowRight'); await w(60); seen.push(await p.evaluate((k) => new FormData(document.querySelector('form')).get(k), k)) } console.log(k, seen.join(' ')) }
  await zero('knob'); await zero('knob2'); 
  const said = []; for (let i = 0; i < 6; i++) { await p.locator('[data-k=num]').getByRole('button', { name: 'Increase' }).click(); await w(80); said.push(await p.locator('[data-k=num] input').first().inputValue()) } console.log('number', said.join(' '))
  // back over zero by hand
  const b = await p.locator('[data-k=b] [data-slot=slider-track]').boundingBox(); await p.mouse.click(b.x + b.width / 2 - 3, b.y + b.height / 2); await w(700); const s = await p.locator('[data-k=b]').innerText(); console.log('slider just under the middle', JSON.stringify(s))
  const st = (await p.locator('[data-k=stat]').innerText()).replace(/\s+/g, ' '); console.log('stat', st); ok('nothing says -0', !/[-−]\D?0(\.0+)?(\s|$)/.test(st + ' ' + s), st + ' | ' + s)
  await p.screenshot({ path: `${__dirname}/zero${process.env.PATCH ? '-fix' : ''}.png` }); await p.context().close()
  const q = await open('Today', { nogl: true }); q.setDefaultTimeout(5000); await q.locator('button').last().click(); await q.waitForTimeout(900); await q.getByRole('button', { name: 'Today' }).click(); await q.waitForTimeout(600); console.log(process.env.TZ, await q.locator('output').textContent(), await q.locator('input[name=d]').inputValue()); await q.context().close()
}
