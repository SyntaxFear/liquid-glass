const lib = require('../../../tools/lib.cjs'), fs = require('fs')
module.exports = async ({ open, browser }) => {
  const mode = process.env.M, out = []
  const o = mode === 'phone' ? { phone: true } : { theme: mode, width: 760, height: 640 }
  const press = { 'glass-select-basic': '[role=combobox]', 'glass-select-search': '[role=combobox]', 'glass-combobox-basic': '[role=combobox]', 'glass-combobox-custom': '[role=combobox]', 'glass-multi-select-basic': '[role=combobox]', 'glass-multi-select-limits': '[role=combobox]', 'glass-color-picker-basic': '[data-slot=popover-trigger]', 'glass-date-picker-basic': '[data-date-field] button', 'glass-date-picker-time': '[data-date-field] button', 'glass-emoji-picker-basic': '[data-slot=popover-trigger]' }
  for (const id of process.env.IDS.split(',')) {
    const p = await open(id, o)
    if (press[id]) { await p.locator(press[id]).first().click(); await p.waitForTimeout(2200) }
    const f = `/tmp/r214-${mode}-${id}.png`; await p.screenshot({ path: f }); out.push([id, f]); await p.close()
  }
  await lib.montage(browser, __dirname + `/sheet-${mode}-${process.env.N}.png`, 5, 400, out)
}
