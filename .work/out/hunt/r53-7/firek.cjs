const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('fire/App', { nogl: true, width: 1280, height: 860, wait: 4000 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'fk')
  const K = async (...k) => { for (const q of k) { await p.keyboard.press(q); await settle(p, 350); console.log('  ', q, '=>', await foc()) } }
  await K('Tab', 'Tab', 'ArrowRight', 'Enter'); await settle(p, 900); await pic(1)
  await K('Tab', 'Tab', 'Enter'); await settle(p, 900); await pic(2)
  await K('ArrowDown', 'Tab', 'Tab', 'Tab', 'Escape'); await settle(p, 900); console.log(await foc()); await pic(3)
  await K('Escape', 'Shift+Tab', 'Tab')
  await p.getByRole('tab', { name: 'Calls' }).focus(); await K('ArrowRight'); await settle(p, 700)
  await p.getByRole('slider', { name: 'Calls by the hour' }).focus(); await K('ArrowRight', 'ArrowDown', 'ArrowDown'); await pic(4); console.log(await p.getByTestId('read').textContent())
  await p.getByRole('slider', { name: 'Shifts' }).focus(); await K('ArrowDown', 'Space', 'ArrowRight', 'Space'); await settle(p, 600); await pic(5); console.log(await p.evaluate(() => (window.L ?? []).splice(0).join('|')), await p.getByRole('slider', { name: 'Shifts' }).getAttribute('aria-valuetext'))
  await K('Shift+Tab', 'Tab', 'Tab')
  await p.getByRole('tab', { name: 'Hours' }).focus(); await K('ArrowRight'); await settle(p, 700)
  await p.getByRole('button', { name: /Hill/ }).focus(); await K('Enter', 'Enter', 'Enter'); await settle(p, 1200); await pic(6)
  await p.done()
}
