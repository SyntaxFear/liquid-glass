// A page that sets its value in requestAnimationFrame, at a person's pace: a press is 70 ms, a key 60 ms, 90 between.
module.exports = async ({ go, ok, settle, HOW }) => {
  for (const how of HOW) for (const [rate, nogl] of [[6, true], [6, true]]) {
    const p = await go(`Eq&how=${how}`, { rate, nogl }); const b = await p.locator('[data-carousel-no-drag]').first().boundingBox(); const X = (i) => b.x + (b.width * (i + 0.5)) / 6, Y = (v) => b.y + 18 + (1 - (v + 12) / 24) * (b.height - 36)
    const plain = (x) => x.filter((v) => v !== 'form'), who = `${rate}x ${nogl ? '' : 'glass '}${how}`
    await p.mouse.move(X(1), Y(0)); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(X(1), Y(i * 0.8)); await settle(p, 16) } await p.mouse.up(); await settle(p, 1200)
    const tap = async (x, y) => { await p.mouse.move(x, y); await p.mouse.down(); await settle(p, 70); await p.mouse.up() }
    let bad = 0; const lost = []; for (const at of [6, -6, 3, -3, 8]) { await p.evaluate(() => (window.said = [])); await tap(X(3), Y(at)); await settle(p, 900); const s = await p.said(); if (plain(s).length !== 1 || !s.includes('form')) { bad++; lost.push([at, (await p.v())[3], s]) } } ok(`${who}: five presses, each told and heard by the form`, !bad, JSON.stringify(lost))
    await p.evaluate(() => (window.said = [])); await tap(X(3), Y(-6)); await settle(p, 120); await tap(X(4), Y(5)); await settle(p, 1000); let v = await p.v(); ok(`${who}: two bands one after the other`, v[3] === -6 && v[4] === 5, JSON.stringify([v, await p.said()]))
    await p.keyboard.down('ArrowUp'); for (let i = 0; i < 9; i++) { await settle(p, 33); await p.keyboard.down('ArrowUp') } await p.keyboard.up('ArrowUp'); await settle(p, 900); const n = (await p.v())[4]; console.log(`${who}: held for ten steps from 5 (to 12):`, n)
    await p.keyboard.down('ArrowDown'); await settle(p, 60); await p.keyboard.up('ArrowDown'); await settle(p, 900); for (let i = 0; i < 4; i++) { await p.keyboard.down('ArrowDown'); await settle(p, 60); await p.keyboard.up('ArrowDown'); await settle(p, 60) } await settle(p, 900); ok(`${who}: five keys`, (await p.v())[4] === n - 5, `${n} -> ${(await p.v())[4]}`); await p.done()
  }
}
