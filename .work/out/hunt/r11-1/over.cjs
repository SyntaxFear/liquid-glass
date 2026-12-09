const OVER = ':is([data-slot$=-content],[data-slot$=-popup]):popover-open:not([data-slot=tooltip-content],[data-slot=hover-card-content],[data-slot$=dialog-content],[data-slot=drawer-content])'
const inner = ['select-basic', 'select-search', 'combobox-basic', 'multi-select-basic', 'date-picker-basic', 'date-range-picker-basic', 'time-picker-basic', 'color-picker-basic', 'popconfirm-basic', 'context-menu-basic', 'phone-input-basic', 'emoji-picker-basic', 'menu-basic', 'dropdown-menu-basic', 'popover-basic', 'split-button-basic', 'filters-basic', 'tags-input-suggestions', 'menubar-basic', 'navigation-menu-basic', 'toolbar-fold', 'breadcrumb-fold', 'rich-text-editor-basic', 'event-calendar-basic', 'table-of-contents-pill', 'prompt-input-lists', 'hover-card-basic', 'tooltip-basic'].map((x) => 'glass-' + x)
const W = 1100, H = 800
module.exports = async ({ open, ok }) => {
  const only = process.env.INNER?.split(',') ?? inner
  for (const outer of (process.env.OUTER ?? 'dialog,sheet').split(',')) for (const d of only) {
    let p; try {
      p = await open('In', { nogl: true, at: `${outer}:${d}`, width: W, height: H, wait: 900 })
      const state = () => p.evaluate((o) => [document.querySelectorAll(o).length, [...document.querySelectorAll('[role=dialog]')].filter((e) => /^Pane/.test(e.innerText.trim())).length].join('/'), OVER)
      const press = async () => { await p.mouse.click(12, H - 12); await p.waitForTimeout(700) }
      const pop = async () => { const t = p.locator(`[data-demo] :is([role=combobox],[aria-haspopup]:not([aria-haspopup=false]),input,textarea)`).first(); const cal = p.locator('[data-demo] button[aria-haspopup]').first(); const e = /date|time/.test(d) && (await cal.count()) ? cal : (await t.count()) && !/popconfirm|context|hover|tooltip/.test(d) ? t : p.locator('[data-demo] :is(button,[role=group],a)').first(); await e.scrollIntoViewIfNeeded(); if (/context/.test(d)) await e.click({ button: 'right', force: true }); else if (/hover|tooltip/.test(d)) await e.hover({ force: true }); else await e.click({ force: true }); if (/suggest|prompt/.test(d)) await p.keyboard.type(/prompt/.test(d) ? '/' : 'a'); await p.waitForTimeout(900) }
      const a = await state(); await pop(); const b = await state(); await press(); const c = await state(); await press(); const e = await state(); await p.context().close()
      // closed by Escape or a choice, then the dim
      p = await open('In', { nogl: true, at: `${outer}:${d}`, width: W, height: H, wait: 900 }); await pop(); await p.keyboard.press('Escape'); await p.waitForTimeout(700); const f = await state(); await press(); const g = await state()
      console.log(outer, d.slice(6).padEnd(24), 'rest', a, 'opened', b, '| press', c, 'press', e, '| esc', f, 'press', g, e.endsWith('/0') && (g.endsWith('/0')) && (b[0] === '0' || c.endsWith('/1')) ? '' : '  <<<')
    } catch (e) { console.log(outer, d, 'ERR', e.message.slice(0, 160)) } await p?.context().close().catch(() => {})
  }
}
