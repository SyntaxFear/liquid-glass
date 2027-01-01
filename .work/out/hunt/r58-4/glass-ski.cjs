module.exports = ({ p, B, A, w }) => [
  async () => { await B('Eagle').first().click() },
  async () => { await B('Meet here').click() },
  async () => { await p.keyboard.press('Escape'); await w(900); await B('Sign in').click() },
  async () => { await p.getByRole('dialog').getByRole('button', { name: /email/ }).click(); await w(1800); await A('Buy a pass').click(); await w(500); await p.getByLabel('Number of your key card').click(); await p.keyboard.type('12345679'); await p.getByRole('button', { name: /From/ }).click(); await w(700); await p.getByRole('gridcell', { name: /^Mar/ }).or(p.getByRole('button', { name: /^Mar/ })).first().click(); await w(700); await p.getByRole('button', { name: /Buy for/ }).click(); await w(2500); await p.getByText('Glass', { exact: true }).click() },
]
