module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify
  for (const scene of ['Router', 'Hidden']) {
    const p = await open('top/' + scene, { nogl: true }), b = p.getByRole('button', { name: 'Back to top' })
    await p.mouse.move(300, 400); await p.mouse.wheel(0, 900); await settle(p, 700); const c = await b.count()
    await p.getByRole('button', { name: 'Sent' }).click(); await settle(p, 700); const d = await b.count()
    ok(scene + ': gone with the box it belongs to', c === 1 && d === 0, S([c, d]))
    if (d) { await b.click(); await settle(p, 700); ok(scene + ': and a press on it does something', (await b.count()) === 0, 'still there, focus ' + (await p.evaluate(() => document.activeElement.tagName))) }
    await p.mouse.move(300, 400); await p.mouse.wheel(0, 900); await settle(p, 700); ok(scene + ': comes in the new one', (await b.count()) === 1); await b.click(); await settle(p, 1500); ok(scene + ': and takes it up', (await b.count()) === 0)
    await p.done()
  }
}
