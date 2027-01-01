module.exports = ({ p, B, A, w }) => [
  async () => { await B('Run the show').click() },
  async () => { await p.getByRole('menuitem', { name: 'Reveal' }).click(); await w(1200); await B('Foxes').click() },
  async () => { await p.getByText('Hall', { exact: true }).click() },
  async () => { await p.getByRole('tab', { name: 'Teams' }).or(p.getByRole('radio', { name: 'Teams' })).first().click(); await w(700); await p.getByRole('button', { name: /^More/ }).first().click() },
]
