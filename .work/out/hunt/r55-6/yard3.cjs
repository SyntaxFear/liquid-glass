const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => { // keys alone
  const { open, settle } = x
  const p = await open('yard/App', { nogl: true, width: 1100, height: 900, wait: 1300 })
  const { pic, step, foc } = require(D + '/lib.cjs')(x, p, 'yk'), K = async (...k) => { for (const s of k) { await p.keyboard.press(s); await settle(p, 60) } }
  const walk = async (n) => { const o = []; for (let i = 0; i < n; i++) { await K('Tab'); o.push((await foc()).slice(0, 50)) } console.log('  ' + o.join(' > ')) }
  await walk(5)
  await step('open', async () => { await p.getByRole('button', { name: 'Open', exact: true }).nth(1).focus(); await K('Enter') }, 900)
  await walk(26)
  await step('draw by keys', async () => { await p.getByRole('application').focus(); await K('Space', 'ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'Space') }, 400); await pic(1)
  await step('ctrl z', () => K('Control+z')); await step('ctrl shift z', () => K('Control+Shift+z'))
  await step('tools', async () => { await p.getByRole('toolbar').getByRole('button').or(p.getByRole('toolbar').getByRole('radio')).first().focus(); await K('ArrowRight', 'ArrowRight', 'Enter') }); await pic(2)
  await step('paint', async () => { await p.getByRole('button', { name: /gradient/ }).focus(); await K('Enter'); await settle(p, 700) }); await walk(4)
  await step('move stop', async () => { await p.getByRole('dialog').getByRole('slider', { name: /Color stop 1/ }).focus(); await K('Shift+ArrowRight', 'Shift+ArrowRight', 'Tab', 'Enter', 'Delete') }, 400); await pic(3)
  await step('esc', () => K('Escape'), 600)
  await step('calc', async () => { await p.getByRole('group', { name: 'Calculator' }).locator('[data-glass-key]').first().focus(); await p.keyboard.type('12.5*4+10%'); await K('Enter') }); await pic(4)
  await step('esc esc', () => K('Escape', 'Escape')); await step('enter in hull sends', async () => { await p.getByRole('textbox', { name: 'Hull number' }).focus(); await K('Enter') }, 1100); await step('again', () => K('Enter'), 1100); await pic(5)
  await step('crew', async () => { await p.getByRole('tablist', { name: 'Yard' }).getByRole('tab', { name: 'Jobs' }).focus(); await K('ArrowRight') }, 700)
  await step('tree', async () => { await p.getByRole('treeitem').first().focus(); await K('ArrowDown', 'ArrowRight', 'ArrowRight', 'Enter') }, 700); await pic(6); await step('left', () => K('ArrowLeft', 'ArrowLeft'), 600); await pic(7); await step('letter', () => K('t')); await walk(3)
  await step('crane', async () => { await p.getByRole('tab', { name: 'Crew' }).focus(); await K('ArrowRight') }, 700); await walk(2)
  await step('switch', async () => { await p.getByRole('switch').focus(); await K('Space') }); await walk(2); await step('hold', async () => { await p.keyboard.down('ArrowUp'); await settle(p, 400); await p.keyboard.press('Tab'); await settle(p, 300); await p.keyboard.up('ArrowUp') }); const a = await p.locator('[data-load]').getAttribute('data-load'); await settle(p, 300); console.log(a, await p.locator('[data-load]').getAttribute('data-load'))
  await step('jobs again', async () => { await p.getByRole('tab', { name: 'Crane' }).focus(); await K('ArrowLeft', 'ArrowLeft') }, 900); await pic(8)
  await step('close job', async () => { await p.getByRole('tab', { name: /Kelp/ }).focus(); await K('Delete') }, 700); await pic(9); await step('plus plus', () => K('Enter', 'Enter', 'Enter', 'Enter'), 900); await pic(10); await step('order', async () => { await p.getByRole('tab', { name: /Kelp/ }).focus(); await K('Shift+ArrowLeft') }, 500); await pic(11)
  await p.done()
}
