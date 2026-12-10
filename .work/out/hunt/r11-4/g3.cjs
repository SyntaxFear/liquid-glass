// disabled / readOnly / options changed while in use
module.exports = async (x) => { const { T } = require('./gen.cjs').kit(x)
  const O = `[{ value: 'a', label: 'Ankara' }, { value: 'b', label: 'Berlin' }, { value: 'c', label: 'Cairo' }, { value: 'd', label: 'Dakar' }]`
  const pop = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup],[role=dialog],[role=menu],[role=listbox],[role=grid]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 4 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[data-closed]') }).map((e) => (e.getAttribute('role') ?? 'popup') + (e.hasAttribute('data-ending-style') ? '(ending)' : '')).join(',') || 'shut')
  const opens = {
    GlassSelect: [`{ options: ${O}, label: 'City', defaultValue: 'b', onValueChange: on('change') }`, 'button:not(#before):not(#after)'],
    GlassCombobox: [`{ options: ${O}, 'aria-label': 'City', onValueChange: on('change') }`, 'input'],
    GlassMultiSelect: [`{ options: ${O}, 'aria-label': 'City', defaultValue: ['a'], onValueChange: on('change') }`, 'input'],
    GlassPhoneInput: [`{ 'aria-label': 'Phone', onValueChange: on('change') }`, 'button:not(#before):not(#after)'],
    GlassDatePicker: [`{ 'aria-label': 'D', defaultValue: '2026-10-16', onValueChange: on('change'), onOpenChange: on('open') }`, 'button:not(#before):not(#after)'],
    GlassDateRangePicker: [`{ 'aria-label': 'D', defaultValue: ['2026-10-16','2026-10-19'], onValueChange: on('change'), onOpenChange: on('open') }`, 'button:not(#before):not(#after)'],
    GlassTimePicker: [`{ 'aria-label': 'D', defaultValue: '14:30', onValueChange: on('change'), onOpenChange: on('open') }`, 'button:not(#before):not(#after)'],
    GlassColorPicker: [`{ onValueChange: on('change'), onOpenChange: on('open') }`, 'button:not(#before):not(#after)'],
    GlassEmojiPicker: [`{ onEmojiSelect: on('emoji'), onOpenChange: on('open') }`, 'button:not(#before):not(#after)'],
    GlassPopconfirm: [`{ title: 'Delete?', onConfirm: on('yes'), onOpenChange: on('open'), children: 'Delete' }`, 'button:not(#before):not(#after)'],
    GlassSplitButton: [`{ 'aria-label': 'S', actions: [{ value: 'a', label: 'Ankara' }, { value: 'b', label: 'Berlin' }, { value: 'c', label: 'Cairo' }], onAction: on('act') }`, 'button[aria-haspopup]'],
    GlassFloatingActionButton: [`{ label: 'New', className: 'absolute right-4 bottom-4', actions: [{ value: 'a', label: 'Ankara', icon: 'x', onSelect: on('a') }, { value: 'b', label: 'Berlin', icon: 'x' }] }`, 'button:not(#before):not(#after)'],
  }
  for (const [c, [pr, tr]] of Object.entries(opens)) await T(c + ' disabled while open', `(on) => ({ c: '${c}', p: ${pr} })`, async (p, s) => {
    const t = p.locator('[data-stage] ' + tr).first(); await t.click(); await p.waitForTimeout(700); const a = await pop(p); await p.put('{ disabled: true }', 900); s('open:', a, '| disabled:', await pop(p), await p.foc(), await p.logs())
    if (await pop(p) !== 'shut') { const it = p.locator(':is([role=option],[role=gridcell] button,[role=menuitem],[role=grid] button):visible').nth(2); await it.click({ timeout: 1500 }).catch((e) => s('no click', e.message.slice(0, 60))); await p.waitForTimeout(300); s('a press in it:', await p.logs(), await pop(p)) }
    await p.keyboard.press('Escape'); await p.waitForTimeout(500); await p.put('{ disabled: false }', 800); s('on again:', await pop(p), await p.foc()); await p.logs(); await t.click(); await p.waitForTimeout(600); s('press:', await pop(p)) })
}
