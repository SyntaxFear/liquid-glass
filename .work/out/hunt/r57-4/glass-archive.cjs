module.exports = ({ p, B, A, w }) => [
  async () => {},
  async () => { await B(/Like The mill/).click(); await p.getByText('Lullabies of the coast').click({ position: { x: 30, y: 5 } }) },
  async () => { await p.getByRole('button', { name: 'Listen' }).first().click(); await w(1500); await p.getByRole('dialog').getByText('Flour on').click() },
  async () => { await p.getByRole('radio', { name: 'Papers' }).click(); await w(600) },
]
