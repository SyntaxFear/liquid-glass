const J = JSON.stringify
module.exports = ({ open, ok, settle }) => ({ J,
  heard: (p) => p.evaluate(() => { const h = window.heard ?? []; window.heard = []; return h }),
  act: (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName}|${e.getAttribute('role') ?? ''}|${e.getAttribute('aria-label') ?? (e.textContent || e.name || '').slice(0, 40)}|${e.getAttribute('aria-valuetext') ?? e.value ?? ''}` }),
  keys: async (p, list, ms = 120) => { for (const k of list) { if (k.startsWith('"')) await p.keyboard.type(k.slice(1), { delay: 40 }); else await p.keyboard.press(k); await settle(p, ms) } },
})
