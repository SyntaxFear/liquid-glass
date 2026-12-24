// The engine's context is lost: (a) while the thing is open, (b) before it is opened. Then it is used.
const T = [['glass-select-basic', 'button'], ['glass-dropdown-menu-basic', 'button'], ['glass-popover-basic', 'button'], ['glass-menu-basic', 'button'], ['glass-dialog-basic', 'button'], ['glass-search-basic', 'input'], ['glass-combobox-basic', 'input'], ['glass-date-picker-basic', 'button'], ['glass-sheet-basic', 'button'], ['glass-tooltip-basic', 'hover'], ['glass-menubar-basic', 'button'], ['glass-toast-basic', 'button'], ['glass-accordion-basic', 'button'], ['glass-action-button-basic', 'button'], ['glass-lightbox-basic', 'button'], ['glass-floating-action-button-basic', 'button']]
module.exports = async ({ open, dir }) => {
  const [a, n] = (process.env.PART ?? '0/1').split('/').map(Number)
  for (const [d, how] of T.filter((_, i) => i % n === a)) {
    for (const when of ['open', 'before']) {
      const p = await open(d, { viewport: { width: 640, height: 560 } }); await p.waitForTimeout(1500)
      const lose = () => p.evaluate(() => gls.map((g) => g.deref()).filter(Boolean).forEach((g) => g.getExtension('WEBGL_lose_context')?.loseContext()))
      const act = async () => { const l = p.locator(`[data-stage] ${how === 'hover' ? 'button' : how}:visible`).first(); try { how === 'hover' ? await l.hover({ timeout: 3000 }) : await l.click({ timeout: 3000 }) } catch (e) { console.log(d, when, 'cannot press', e.message.slice(0, 80)) } await p.waitForTimeout(2600) }
      if (when === 'before') { await lose(); await p.waitForTimeout(400); await act() } else { await act(); await lose(); await p.waitForTimeout(1500) }
      await p.screenshot({ path: `${dir}/af-${d}-${when}.png` })
      if (when === 'open') { await p.keyboard.press('Escape'); await p.waitForTimeout(1500); await p.screenshot({ path: `${dir}/af-${d}-shut.png` }) }
      await p.context().close()
    }
  }
}
