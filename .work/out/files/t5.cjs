module.exports = async ({ open, ok }) => {
  for (const [d, o] of [['glass-signature-pad-kept', {}], ['glass-image-cropper-basic', {}], ['glass-image-cropper-aspects', { theme: 'dark' }], ['glass-signature-pad-basic', { theme: 'dark' }], ['glass-rich-text-editor-page', { theme: 'dark' }]]) {
    const t = Date.now(); let e = ''
    try { const p = await open(d, { ...o, width: 760, deviceScaleFactor: 2 }); await p.locator('main > section').first().screenshot({ timeout: 25000 }); await p.context().close() } catch (x) { e = x.message.slice(0, 200) }
    ok(d, !e, `${Date.now() - t} ms ${e}`)
  }
}
