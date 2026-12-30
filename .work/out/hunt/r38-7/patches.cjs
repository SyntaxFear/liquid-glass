module.exports = [
  // 1: glass over a photo that becomes another one (or that comes late) looks again.
  ['engine.ts', "  // A radial bend scales with the viewport.\n", `  // A picture in the page has become another: the glass over it looks again.
  document.addEventListener(
    'load',
    (e) => {
      const image = e.target
      if (!(image instanceof HTMLImageElement)) return
      const at = image.getBoundingClientRect()
      for (const v of views) {
        const host = hostOf(v)
        if (!host || v.dirty || host.contains(image)) continue
        const box = host.getBoundingClientRect()
        if (box.right > at.left && box.left < at.right && box.bottom > at.top && box.top < at.bottom) v.dirty = true
      }
      wake()
    },
    true,
  )
  // A radial bend scales with the viewport.
`],
  // 2-4: how far the reading glass may reach past its chart is asked again once the chart has come to rest, and as another point is read.
  ['glass-chart.tsx', "    const el = wrap.current\n    const box = el?.parentElement?.getBoundingClientRect()\n    if (!el || !box) return\n", "    const el = wrap.current\n    const look = () => {\n    const box = el?.parentElement?.getBoundingClientRect()\n    if (!el || !box) return\n"],
  ['glass-chart.tsx', "    own.current.spare = Math.min(BESIDE, reach)\n  }, [room.width])", "    own.current.spare = Math.min(BESIDE, reach)\n    }\n    look()\n    // (What it stands in may still be on its way: a page that slides in.)\n    const later = [400, 1000].map((ms) => setTimeout(look, ms))\n    return () => later.forEach(clearTimeout)\n  }, [room.width, at])"],
  // 5, 6: a menu that is out while its place is hidden finds its places as that is shown.
  ['glass-radial-menu.tsx', "    addEventListener('resize', look)\n", "    addEventListener('resize', look)\n    const size = new ResizeObserver(look)\n    size.observe(el)\n"],
  ['glass-radial-menu.tsx', "      removeEventListener('resize', look)\n", "      removeEventListener('resize', look)\n      size.disconnect()\n"],
]
