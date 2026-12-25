const O='/tmp/claude-0/s/327986534439/scratchpad/r10/', k=process.argv[2]==='main'?'after':'before'
module.exports = async ({ open }) => {
  let p = await open('OverDim', { width: 640, height: 520, shape: 2, wait: 3500 }); await p.getByRole('textbox').first().fill('Nino Beridze'); await p.getByRole('dialog').getByRole('combobox').click(); await p.waitForTimeout(1500); if (k === 'before') await p.screenshot({ path: O + 'dim0.png' }); await p.mouse.click(20, 500); await p.waitForTimeout(2500); await p.screenshot({ path: `${O}dim-${k}.png` }); await p.context().close()
  p = await open('Refused', { width: 420, height: 380, shape: 2, wait: 3500 }); for (const [r, n] of [['switch', 'Two-step'], ['checkbox', 'Wed'], ['radio', 'Pro']]) { await p.getByRole(r, { name: n }).focus(); await p.keyboard.press('Space'); await p.waitForTimeout(300) } await p.waitForTimeout(1500); await p.screenshot({ path: `${O}ref-${k}.png` }); await p.context().close()
}
