const { shot, said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('gamek/App', { width: 900, height: 860, wait: 1200, quiet: true, nogl: true }); let i = 0
  const K = async (n, ks, ms = 400) => { for (const k of [].concat(ks)) { typeof k === 'number' ? await settle(p, k) : k.startsWith('"') ? await p.keyboard.type(k.slice(1), { delay: 30 }) : await p.keyboard.press(k); await settle(p, 60) } await settle(p, ms); await shot(p, 'gk' + ++i); console.log('#', i, n, '|', await foc(p), '|', await said(p)) }
  const where = () => p.evaluate(() => document.querySelector('.overflow-hidden > span.size-7')?.style.translate), aim = () => p.getByText('Aims').innerText()
  await K('to walk', ['Tab', 'Tab']); await p.keyboard.down('ArrowLeft'); await p.keyboard.down('ArrowDown'); await settle(p, 400); console.log(await where(), await p.evaluate(() => document.activeElement.getAttribute('aria-valuetext')))
  await K('Tab while held', ['Tab']); const a = await where(); await settle(p, 300); console.log('still', a === await where()); await p.keyboard.up('ArrowLeft'); await p.keyboard.up('ArrowDown')
  await p.keyboard.down('ArrowUp'); await settle(p, 200); console.log(await aim(), await p.evaluate(() => document.activeElement.getAttribute('aria-valuetext'))); await K('escape', ['Escape']); console.log(await aim()); await p.keyboard.up('ArrowUp')
  await p.keyboard.down('ArrowUp'); await settle(p, 150); await p.keyboard.press('Shift+Tab'); console.log(await aim()); await p.keyboard.up('ArrowUp')
  await p.getByRole('button', { name: 'Play' }).or(p.getByRole('tab', { name: 'Play' })).first().focus(); await K('to me', ['End'], 900)
  await p.getByRole('slider', { name: 'Color stop 1' }).focus(); await K('stop keys', ['ArrowRight', 'Shift+ArrowRight', 'Tab', 'Enter']); 
  await K('mixer', ['Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'ArrowLeft', 'ArrowDown'])
  await p.getByRole('textbox', { name: /ngle/ }).or(p.getByRole('spinbutton', { name: /ngle/ })).first().focus(); await K('angle', ['Control+a', '"45', 'Enter', 'ArrowUp', 'Shift+ArrowUp'])
  await p.getByRole('button', { name: /^Add a/i }).first().focus().catch((e) => console.log('add?')); await K('add', ['Enter'], 500); await K('delete', ['Delete'], 500)
  await K('undo by preset', ['End'], 200); console.log(await p.getByRole('slider').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') + '=' + e.getAttribute('aria-valuetext')).join(' | ')))
  await p.getByRole('button', { name: 'Invite' }).focus(); await K('invite', ['Enter'], 1000); await K('ivo fails', ['Enter'], 1000); await K('again', ['Enter'], 1400)
  await p.done()
}
