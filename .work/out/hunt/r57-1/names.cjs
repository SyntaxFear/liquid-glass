module.exports = async ({ open, ok }) => { const p = await open('names/Names', { nogl: true })
  for (const n of ['b.ged', 'Query', 'c.ged', 'Mine']) ok(`an editor is called ${n}`, await p.getByRole('textbox', { name: n, exact: true }).count() === 1)
  await p.done() }
