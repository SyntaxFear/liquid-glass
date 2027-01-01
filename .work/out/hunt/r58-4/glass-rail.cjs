module.exports = ({ p, B, w }) => [
  async () => { await B('North points').click(); await w(900); },
  async () => { await p.keyboard.press('Escape'); await w(700); const b = await p.getByLabel('Throttle').first().boundingBox(); await p.mouse.move(b.x + 48, b.y + 48); await p.mouse.down(); await p.mouse.move(b.x + 48, b.y + 10, { steps: 4 }) },
  async () => { await p.mouse.up(); await p.getByRole('radio', { name: 'Plan' }).or(p.getByRole('tab', { name: 'Plan' })).first().click() },
  async () => { await p.getByRole('radio', { name: 'Keys' }).or(p.getByRole('tab', { name: 'Keys' })).first().click(); await w(900); await p.getByRole('button', { name: /^Whistle/ }).click() },
]
