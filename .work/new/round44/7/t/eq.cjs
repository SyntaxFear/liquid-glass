module.exports = async ({ go, ok, settle, HOW }) => {
  for (const how of HOW) for (const nogl of how === 'now' ? [true, false] : [true]) {
    const p = await go(`Eq&how=${how}`, { rate: how === 'now' ? 6 : 4, nogl }); const pad = p.locator('[data-carousel-no-drag]').first(), b = await pad.boundingBox(); const X = (i) => b.x + (b.width * (i + 0.5)) / 6, Y = (v) => b.y + 18 + (1 - (v + 12) / 24) * (b.height - 36)
    await p.mouse.move(X(1), Y(0)); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(X(1) + i * 3, Y(i)); } await p.mouse.up(); await settle(p, 700)
    let v = await p.v(); const v1 = v[1]; ok(`${how}/${nogl}: a drag`, Math.abs(v1 - 8) <= 1 && (await p.said()).filter((x) => x !== 'form').length === 1, JSON.stringify([v, await p.said()]))
    await p.mouse.click(X(3), Y(-6)); await p.mouse.click(X(4), Y(5)); await settle(p, 600); v = await p.v(); ok(`${how}: two bands pressed quickly keep both`, Math.abs(v[3] + 6) <= 1 && Math.abs(v[4] - 5) <= 1 && v[1] === v1, JSON.stringify(v))
    for (let i = 0; i < 5; i++) await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('PageDown'); await settle(p, 700); const n = await p.v(); ok(`${how}: keys`, n[4] === v[4] + 5 && n[5] < 0, JSON.stringify(n))
    // double press puts back
    await p.mouse.dblclick(X(1), Y(n[1])); await settle(p, 600); ok(`${how}: a double press puts back`, (await p.v())[1] === 0, JSON.stringify(await p.v()))
    // turned off in the middle; escape in the middle
    await p.mouse.move(X(2), Y(0)); await p.mouse.down(); await p.mouse.move(X(2), Y(6)); await p.keyboard.press('Escape'); await p.mouse.move(X(2), Y(9)); await p.mouse.up(); await settle(p, 600); ok(`${how}: Escape in a drag`, (await p.v())[2] === 0, JSON.stringify(await p.v()))
    // preset while a hand is on it, and suspended while dragged
    await p.mouse.move(X(2), Y(0)); await p.mouse.down(); await p.mouse.move(X(2), Y(4)); await p.evaluate(() => window.wait()); await settle(p, 150); await p.evaluate(() => window.come()); await settle(p, 300); await p.mouse.move(X(2), Y(-9)); await p.mouse.up(); await settle(p, 400); const x = await p.v(); await p.evaluate(() => window.put([1, 2, 3, 4, 5, 6])); await settle(p, 600); ok(`${how}: whole after being suspended in a drag (${x[2]})`, (await p.v()).join() === '1,2,3,4,5,6' && await p.evaluate(() => new FormData(document.forms[0]).getAll('eq').join()) === '1,2,3,4,5,6', JSON.stringify(await p.v()))
    await p.mouse.move(5, 5); await settle(p, 300); if (!nogl) await p.screenshot({ path: `${__dirname}/../eq.png` })
    await p.done()
  }
}
