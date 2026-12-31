module.exports = async ({ go, ok, settle, HOW }) => {
  for (const how of HOW) for (const rate of [1, 4]) {
    const p = await go(`Eq&how=${how}`, { rate }); const b = await p.locator('[data-carousel-no-drag]').first().boundingBox(); const X = (i) => b.x + (b.width * (i + 0.5)) / 6, Y = (v) => b.y + 18 + (1 - (v + 12) / 24) * (b.height - 36)
    const plain = (x) => x.filter((v) => v !== 'form')
    // before any drag
    await p.mouse.click(X(3), Y(-6)); await p.mouse.click(X(4), Y(5)); await settle(p, 700); const a = [await p.v(), plain(await p.said())]
    ok(`${rate}x ${how}: two presses before a drag: value`, a[0][3] === -6 && a[0][4] === 5, a[0]); ok(`${rate}x ${how}:   and told twice`, a[1].length === 2, JSON.stringify(a[1]))
    await p.evaluate(() => { window.heard = 0; document.forms[0].addEventListener('input', () => window.heard++) }); await p.evaluate(() => (window.said = [])); await p.mouse.move(X(1), Y(0)); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(X(1), Y(i * 0.8)); await settle(p, 12) } await p.mouse.up(); await settle(p, 700); ok(`${rate}x ${how}: the drag is told once`, plain(await p.said()).length === 1, JSON.stringify(await p.said()))
    await p.evaluate(() => (window.said = [])); await p.mouse.click(X(3), Y(6)); await p.mouse.click(X(5), Y(-5)); await settle(p, 700); const c = [await p.v(), plain(await p.said())]
    ok(`${rate}x ${how}: two presses after a drag: value`, c[0][3] === 6 && c[0][5] === -5, c[0]); ok(`${rate}x ${how}:   and told twice`, c[1].length === 2, JSON.stringify(c[1])); console.log('  the form heard', await p.evaluate(() => window.heard))
    const was = (await p.v())[5]; for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowUp'); await settle(p, 700); ok(`${rate}x ${how}: six keys are six steps`, (await p.v())[5] === was + 6, `${was} -> ${(await p.v())[5]}`); await p.done()
  }
}
