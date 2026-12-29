// The main job of each part, by mouse, and what the form should then send
const Q = (p, s) => p.locator(s).first()
const box = async (l) => { await l.scrollIntoViewIfNeeded(); return l.boundingBox() }
exports.jobs = {
  icon: async (p, n = 0) => { await Q(p, '[data-part] button[aria-haspopup]').click(); await p.waitForTimeout(900); await p.locator('[data-glass-popup] [role=gridcell] button, [data-glass-popup] [role=gridcell], [data-glass-popup] button[aria-label=sun]').filter({ visible: true }).nth(1 + n).click(); await p.waitForTimeout(700); return /sun|leaf|home/ },
  iconpanel: async (p, n = 0) => { await p.locator('[data-part] [role=gridcell]').nth(1 + n).click(); return /sun|leaf|home/ },
  equalizer: async (p, n = 0) => { const b = await box(p.locator('[data-part] [data-drawer-no-drag]').first()); await p.mouse.move(b.x + b.width / 12, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 12, b.y + b.height / 4 + n * 10, { steps: 5 }); await p.mouse.up(); return /[1-9]/ },
  drawing: async (p, n = 0) => { const b = await box(p.locator('[data-part] [role=application]')); await p.mouse.move(b.x + 60, b.y + 60 + n * 30); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 120, { steps: 6 }); await p.mouse.up(); return /^data:image/ },
  cascader: async (p, n = 0) => { await Q(p, '[data-part] [data-cascader-field] button').click(); await p.waitForTimeout(700); for (const w of ['Asia', 'Japan', n ? 'Osaka' : 'Kyoto']) { await p.getByRole('option', { name: w }).click(); await p.waitForTimeout(350) } await p.waitForTimeout(500); return /kyo|osa/ },
  recorder: async (p, n = 0) => { await p.locator('[data-part] [data-glass-recorder]').click(); await p.keyboard.press(n ? 'Control+j' : 'Control+k'); await p.waitForTimeout(100); return /mod\+[jk]/ },
  font: async (p, n = 0) => { await Q(p, '[data-part] input[role=combobox]').click(); await p.waitForTimeout(700); await p.getByRole('option').nth(1 + n).click(); await p.waitForTimeout(600); return /\w+/ },
  like: async (p) => { await p.locator('[data-part] button[aria-pressed]').click(); return null },
  keys: async (p) => { await Q(p, '[data-part] input').click(); for (const k of ['h', 'e', 'j']) await p.locator('[data-part] [data-glass-key="' + k + '"]').click(); return /hej/i },
}
exports.focus = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName} ${a.getAttribute('aria-label') ?? a.name ?? ''} ${(a.textContent ?? '').slice(0, 20)}`.trim() })
