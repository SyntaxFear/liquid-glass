const D = '/home/user/liquid-glass/.work/out/hunt/r58-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('look/Look', { nogl: true, width: 1000, height: 820 })
  const { foc, L, step, b, pic } = require(D + '/lib.cjs')(x, p, 'lk')
  for (const [n, sel] of [['order.json', '[role=treeitem]'], ['map.scan', 'button[aria-label=Magnify]'], ['shoe.turn', '[role=slider]'], ['box.zip', 'tbody tr,[role=row][aria-level]'], ['said.words', '[role=slider]'], ['size.pick', '[role=listbox]'], ['mix.eq', 'input[type=range],[role=slider]'], ['sum.calc', '[role=group] button'], ['marks.set', 'input']]) {
    console.log('==', n); await b(new RegExp(n)).first().click(); await settle(p, 900); await L()
    await p.getByRole('dialog').locator(sel).first().focus()
    for (const k of n === 'map.scan' ? ['Enter', 'ArrowRight', 'ArrowLeft', 'Space', 'Space', 'Escape'] : ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'Space', 'Escape']) { await p.keyboard.press(k); await settle(p, 350); console.log('  ', k, '=>', await foc(), '|', await L(), '|', await p.getByRole('dialog').count() ? 'open' : 'shut'); if (!(await p.getByRole('dialog').count())) break }
    if (await p.getByRole('dialog').count()) { await p.keyboard.press('Escape'); await settle(p, 700) } await L()
  }
  await p.done()
}
