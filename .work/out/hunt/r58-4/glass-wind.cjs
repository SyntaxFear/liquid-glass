module.exports = ({ p, B, A, w }) => [
  async () => { await p.getByRole('option', { name: /Turbine 6/ }).click() },
  async () => { await B('Look at it').click(); await w(1500); const b = await p.getByRole('slider').boundingBox(); await p.mouse.move(b.x + 66, b.y + 66); await p.mouse.down(); await p.mouse.move(b.x + 110, b.y + 30, { steps: 4 }) },
  async () => { await p.mouse.up(); await p.keyboard.press('Escape'); await w(1200); await p.getByRole('button', { name: /^Price/ }).click(); await w(2500); const b = await p.getByRole('slider').boundingBox(); await p.mouse.move(b.x + 300, b.y + 90); await w(1000) },
  async () => { await p.getByRole('button', { name: /^Curve/ }).click(); await w(500); await p.getByRole('textbox').click(); await p.keyboard.type('x') },
]
