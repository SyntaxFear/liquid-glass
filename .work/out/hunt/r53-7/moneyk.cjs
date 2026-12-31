const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 1280, height: 1300 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'mk')
  const K = async (...k) => { for (const q of k) { await p.keyboard.press(q); await settle(p, 300); console.log('  ', q, '=>', await foc(), '|', await p.evaluate(() => (window.L ?? []).splice(0).join('|'))) } }
  await p.getByRole('radio', { name: 'Plan', exact: true }).focus(); await K('ArrowRight'); await settle(p, 1500)
  await K('Tab', 'Tab', 'ArrowDown', 'ArrowRight', 'ArrowRight', 'Space', 'ArrowDown', 'Space', 'c'); await pic(1)
  await K('Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Enter'); await settle(p, 600); await K('Tab', 'Enter', 'Tab', 'Enter'); await settle(p, 1100); console.log(await foc()); await pic(2)
  await b('Undo').click(); await settle(p, 900); console.log(await foc()); await pic(3)
  const t = p.getByRole('slider', { name: 'Where it goes' }); await t.focus(); await K('End', 'ArrowLeft', 'Home'); console.log(await t.getAttribute('aria-valuetext'))
  const s = p.getByRole('slider', { name: 'Who pays what' }); await K('Tab', 'End', 'Home', 'ArrowDown'); console.log(await s.getAttribute('aria-valuetext')); await K('Escape', 'Tab'); await pic(4)
  await p.done()
}
