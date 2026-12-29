const A = require('/home/user/liquid-glass/.work/out/hunt/r25-2/audit.cjs')
const popup = (p) => p.evaluate(() => [...document.querySelectorAll('[role=listbox],[role=dialog]')].map((e) => { const r = (e.closest('[data-glass-popup],[data-slot$=content]') ?? e).getBoundingClientRect(); return `${e.getAttribute('role')} ${Math.round(r.left)},${Math.round(r.top)}-${Math.round(r.right)},${Math.round(r.bottom)}${r.left < 0 || r.top < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 ? ' OUT' : ''}` }).join(' ; '))
const act = {
  zone: async (p) => { await p.getByRole('combobox').first().click(); await p.waitForTimeout(500); console.log('  ', await popup(p)) },
  bell: async (p) => { await p.locator('[data-slot=popover-trigger], button[aria-haspopup]').first().click(); await p.waitForTimeout(600); console.log('  ', await popup(p)) },
  calc: async (p) => { await p.locator('[role=group] button, [data-pad] button').first().focus().catch(() => {}); for (const k of '*987654321/0=') await p.keyboard.press(k); await p.waitForTimeout(150) },
  dock: async (p) => { await p.getByRole('button').last().hover().catch(() => {}); await p.waitForTimeout(900) },
  candle: async (p) => { const s = p.getByRole('slider').first(); const b = await s.boundingBox(); if (b) { await p.mouse.move(b.x + b.width - 6, b.y + 60); await p.waitForTimeout(600) } },
  comment: async (p) => { await p.getByRole('button', { name: /^(Antworten|პასუხის გაცემა|رد)/ }).last().click(); await p.waitForTimeout(500); await p.keyboard.type('Donaudampfschifffahrt '.repeat(4)); await p.waitForTimeout(300) },
}
module.exports = async (x) => { const c = process.env.ONLY; const o = { act: act[c], pics: (process.env.PICS || '').split(',') }; if (process.env.WID) o.widths = [+process.env.WID]; if (process.env.PLACES) o.places = process.env.PLACES.split(','); await A.round(x, 'b', c, o) }
