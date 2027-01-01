module.exports = ({ p, B, A, w }) => [
  async () => { await p.getByRole('button', { name: /Key card/ }).click(); await w(1600); await B('Start the camera').click(); await w(1500) },
  async () => { await p.getByRole('tab', { name: 'Out' }).or(p.getByRole('radio', { name: 'Out' })).first().click(); await w(700); await B('Tell her').click() },
  async () => { await p.keyboard.press('Escape'); await w(800); await p.getByRole('tab', { name: 'Else' }).or(p.getByRole('radio', { name: 'Else' })).first().click(); await w(900); await B('South').last().click() },
]
