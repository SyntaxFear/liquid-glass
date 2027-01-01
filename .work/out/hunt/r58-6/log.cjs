module.exports = async ({ open, ok, settle }) => {
  const p = await open('log/Log', { nogl: true })
  for (const [n, w] of [['kiln.txt', 'S2 stopped'], ['kiln.log', 'S2 stopped'], ['server.log', 'from a disk']]) { await p.getByRole('button', { name: n }).click(); await settle(p, 900); const t = await p.getByRole('dialog').innerText(); ok(`${n} can be read`, t.includes(w), t.replace(/\n/g, ' | ')); await p.keyboard.press('Escape'); await settle(p, 800) }
  await p.done()
}
