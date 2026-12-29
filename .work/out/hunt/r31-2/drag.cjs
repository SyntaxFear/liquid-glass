module.exports = async ({ open, ok, settle }) => {
  for (const [n, place] of [['Area','Dialog'],['Div','Dialog'],['Own','Dialog'],['Own','Sheet']]) { const p = await open('drag/' + n, { nogl: true, in: place }); await p.evaluate(() => { window.S = document.querySelector('[data-s]') ?? document.querySelector('[data-glass-code-editor] .font-mono') })
    const b = await p.evaluate(() => { const r = S.getBoundingClientRect(); return { x: r.x, y: r.y, h: r.height } })
    for (const past of [15, 30]) { await p.evaluate(() => { S.scrollTop = 0 }); await p.mouse.move(b.x + 120, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + 150, b.y + 90, { steps: 4 }); for (let i = 0; i < 20; i++) { await p.mouse.move(b.x + 150 + (i % 2), b.y + b.h + past + (i % 3)); await settle(p, 60) } await settle(p, 600); const t = await p.evaluate(() => S.scrollTop); await p.mouse.up(); ok(`${n}: a drag ${past} px past the foot scrolls`, t > 50, t) } await p.done() }
}
