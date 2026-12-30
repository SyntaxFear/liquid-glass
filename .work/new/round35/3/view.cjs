module.exports = async ({ open, ok, settle }) => {
  for (const touch of process.env.PATCH ? [] : [false, true]) {
    const p = await open('view/One', { nogl: !touch, touch, width: 390, height: 700 })
    const said = () => p.evaluate(() => { const s = window.said ?? []; window.said = []; return s })
    const b = p.getByRole('button'), r = await b.boundingBox(), cx = r.x + r.width / 2, cy = r.y + r.height / 2
    const hit = async (x, y) => { touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 250) }
    for (const [dx, dy] of [[0, 0], [14, 0], [0, 14], [-14, 0], [11, 11], [18, 0], [0, -18], [0, 22], [15, 15], [-24, 0], [30, 0]]) {
      await hit(cx + dx, cy + dy); const n = await b.getAttribute('aria-label'); console.log(touch ? 'finger' : 'mouse', dx, dy, n, JSON.stringify((await said()).slice(0, 4)))
      if (n === 'Stop turning') { await b.click(); await settle(p, 100) } await p.getByRole('slider').press('Home'); await said()
    }
    await p.screenshot({ path: __dirname + `/view-${touch}.png` }); await p.done()
  }
  const p = await open('view/Forms', { nogl: true }); await p.getByRole('button', { name: 'Turn by itself' }).click(); await settle(p, 500); ok('turns in a form, not sent', (await p.evaluate(() => window.said)).every((x) => x !== 'sent'))
  await p.getByRole('button', { name: 'off' }).click(); await settle(p, 300); const a = await p.evaluate(() => window.said.length); await settle(p, 500); ok('a fieldset that goes off stops it', (await p.evaluate(() => window.said.length)) === a, a); await p.done()
}
