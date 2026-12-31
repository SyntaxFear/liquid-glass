const [L, P] = ['glass-layer.tsx', 'glass-popup.tsx']
module.exports = [
  // asked stays until a picture is taken: a spring's frame, or a scroll, in between must not lose it. And a box that scrolls under the glass asks as well.
  [L, "asked = refresh\n", "asked ||= refresh\n"],
  [L, "                  if (page.ctx && again) {\n                    page.stale = false\n", "                  if (page.ctx && again) {\n                    asked = page.stale = false\n"],
  [L, "a.bottom > b.top && a.top < b.bottom)) return\n      }\n", "a.bottom > b.top && a.top < b.bottom)) return\n        asked = true\n      }\n"],
  [P, "        asked = refresh\n        if (refresh) readColours()\n        const s = shape()\n        if (!s) return null", "        asked ||= refresh\n        if (refresh) readColours()\n        const s = shape()\n        if (!s) return null"],
  [P, "        asked = refresh\n", "        asked ||= refresh\n"],
  [P, "          if (page.ctx && again) {\n            page.stale = false\n", "          if (page.ctx && again) {\n            asked = page.stale = false\n"],
  [P, "p.scrolled = true\n", "p.scrolled = true\n      if (ev.target instanceof Element) asked = true\n"],
]
