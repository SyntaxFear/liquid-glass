const { J, slow, touch } = require('./lib.js')
// drawing: five quick lines, undo in between, page that answers late; the rubber; a line cut short
module.exports = async ({ open, ok, settle }) => {
  const W = process.env.ONLY ? process.env.ONLY.split(',') : ['Own', 'Raf', 'Transition', 'Deferred', 'Late']
  for (const s of W) { const p = await open('a/Dra' + s, { nogl: true }); await slow(p, 4)
    const sheet = await p.locator('[data-glass-drawing] svg').last().evaluate(() => { const e = [...document.querySelectorAll('[data-glass-drawing] *')].filter((e) => e.clientHeight > 200).at(-1).getBoundingClientRect(); return { x: e.x, y: e.y, w: e.width, h: e.height } })
    const line = async (y, x0 = 40, x1 = 240) => { await p.mouse.move(sheet.x + x0, sheet.y + y); await p.mouse.down(); for (let i = 1; i <= 6; i++) await p.mouse.move(sheet.x + x0 + ((x1 - x0) * i) / 6, sheet.y + y + (i % 2) * 4); await p.mouse.up() }
    const n = () => p.evaluate(() => ({ seen: [...document.querySelectorAll('[data-glass-drawing] path[fill]')].filter((e) => (e.getAttribute('d') ?? '').length > 30 && !e.closest('button')).length, kept: window.draw?.strokes.length ?? 0, told: window.drawn, wide: window.draw?.strokes.map((s) => Math.round(s.points.at(-1)[0] - s.points[0][0])) }))
    for (let i = 0; i < 5; i++) await line(40 + i * 35); let e = await n(); await settle(p, 600); e = await n()
    ok(`${s}: five quick lines`, e.kept === 5 && e.seen === 5, J(e)); ok(`${s}: each whole`, e.wide?.every((w) => Math.abs(w - 200) < 6), J(e.wide))
    for (let i = 0; i < 3; i++) await p.keyboard.press('Control+z'); await settle(p, 600); e = await n(); ok(`${s}: 3 undone (keys)`, e.kept === 2 && e.seen === 2, J(e))
    await p.getByRole('button', { name: 'Redo' }).click(); await line(240); await settle(p, 600); e = await n(); ok(`${s}: redo, then a line at once`, e.kept === 4 && e.seen === 4, J(e))
    await p.getByRole('button', { name: 'Undo' }).click(); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 600); e = await n(); ok(`${s}: 2 undone`, e.kept === 2 && e.seen === 2, J(e))
    // rubber down through both and at once a line after
    await p.getByRole('radio', { name: 'Eraser' }).or(p.getByRole('button', { name: 'Eraser' })).first().click(); await p.mouse.move(sheet.x + 140, sheet.y + 10); await p.mouse.down(); for (let i = 1; i < 12; i++) await p.mouse.move(sheet.x + 140, sheet.y + 10 + i * 10); await p.mouse.up(); await settle(p, 500); e = await n(); ok(`${s}: rubbed in two`, e.kept === 4 && e.seen === 4, J(e))
    await p.getByRole('button', { name: 'Clear' }).click(); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 500); e = await n(); ok(`${s}: cleared and back`, e.kept === 4 && e.seen === 4, J(e)); await p.done() }
}
