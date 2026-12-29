module.exports = async ({ open, ok, settle }) => {
  const p = await open('hotspot-double/Spots', { nogl: true }), B = p.getByRole('button', { name: 'Sail', exact: true }), n = () => p.getByRole('dialog', { name: 'Sail' }).count()
  await B.dblclick(); await settle(p, 700); ok('a double click opens the card', await n() === 1); await B.click(); await settle(p, 600); ok('one more press shuts it', await n() === 0); await B.click(); await settle(p, 150); await B.click(); await settle(p, 600); ok('told', true, await p.evaluate(() => said.join())); await p.done()
}
