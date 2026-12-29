const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, settle }) => {
  for (const theme of ['light', 'dark']) {
    const p = await open('b2/Phone', { width: 390, height: 780, touch: true, theme, wait: 2500, timeout: 40000 })
    for (const k of ['7', '8', '+', '5', '=']) await p.locator(`[data-glass-key="${k}"]`).dispatchEvent('click', { detail: 0 })
    await p.getByLabel('n', { exact: true }).fill('12345'); await settle(p, 1500); await p.screenshot({ path: O + `p-${theme}.png`, timeout: 40000 }); await p.done()
  }
}
