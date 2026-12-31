module.exports = async ({ open, ok, settle }) => {
  for (const [theme, nogl] of [['light', false], ['dark', true]]) {
    const p = await open('cross/Find', { theme, nogl, width: 420, height: 240, shape: 2 })
    const f = p.getByRole('searchbox', { name: 'Find a game' }); await f.click(); await p.keyboard.type('sicilian'); await settle(p, 900)
    const r = await f.boundingBox(); await p.mouse.move(r.x + r.width - 30, r.y + 8); await settle(p, 300)
    await p.screenshot({ path: `${__dirname}/../../cross-${theme}${process.env.PATCH ? '-fixed' : ''}.png` })
    // The browser's own cross stands at the end of the text's room: a press there empties the field.
    await p.mouse.click(r.x + r.width - 8, r.y + r.height / 2); await settle(p, 300)
    ok(`${theme}: only the kit's own cross clears`, (await f.inputValue()) === 'sicilian', JSON.stringify(await f.inputValue()))
    await p.keyboard.press('Control+a'); await p.keyboard.type('x'); await settle(p, 700); await p.getByRole('button', { name: 'Clear' }).click(); await settle(p, 400); ok(`${theme}: and that one does`, (await f.inputValue()) === '')
    const g = p.getByRole('searchbox', { name: 'Bare' }); await g.click(); await p.keyboard.type('abc'); const s = await g.boundingBox(); await p.mouse.move(s.x + 50, s.y + 8); await p.mouse.click(s.x + s.width - 8, s.y + s.height / 2); ok(`${theme}: without clearable the browser's stays`, (await g.inputValue()) === '')
    await p.done()
  }
}
