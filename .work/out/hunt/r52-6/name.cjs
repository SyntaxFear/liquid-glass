module.exports = async ({ open, ok, settle }) => {
  for (const d of ['glass-gradient-picker-basic', 'glass-color-picker-basic']) { const p = await open(d, { nogl: true }); await settle?.(p, 500); console.log(d, (await p.locator('body').ariaSnapshot()).split('\n').filter((l) => /button|group|text/.test(l)).slice(0, 12).join('\n')); console.log(await p.locator('[data-slot=color-picker]').evaluate((e) => e.outerHTML.slice(0, 1500))); await p.done?.() }
}
