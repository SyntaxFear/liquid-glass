module.exports = async ({ open, ok, settle }) => {
  const look = (p) => p.evaluate(() => { const down = document.querySelector('[data-step=down]'); return { pad: getComputedStyle(document.querySelector('[data-t]')).paddingLeft, down: getComputedStyle(down).opacity } })
  const alone = await open('kit-fields/Alone'), a = await look(alone); await alone.done()
  const beside = await open('kit-fields/Basic'), b = await look(beside); await beside.done()
  ok('a text area and a field that is off in the same pane change nothing in their neighbours', a.pad === '0px' && JSON.stringify(a) === JSON.stringify(b), JSON.stringify([a, b]))
  const p = await open('kit-fields/Behind'); await p.getByText('Open').click(); await settle(p, 900)
  ok('a Field behind an open dialog is no field that is off', (await p.evaluate(() => { let n = document.querySelector('input'), o = 1; for (; n; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o })) === 1); await p.done()
}
