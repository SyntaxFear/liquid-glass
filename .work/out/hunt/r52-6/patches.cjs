const F = 'glass-gradient-picker.tsx'
module.exports = [
  [F, "  const held = useRef(false)\n  const drag = useRef<{ id: number; dx: number; x: number; moved: boolean; before: GlassGradient; was: number } | null>(null)", "  const held = useRef(false)\n  /** A key is down that moves one. (What a hand did is told as it lets go; a press on the mixer takes the focus from here when its colour has begun to change already.) */\n  const keyed = useRef(false)\n  const drag = useRef<{ id: number; dx: number; x: number; moved: boolean; before: GlassGradient; was: number } | null>(null)"],
  [F, "    move(i, now().stops[i].at + step)\n", "    keyed.current = true\n    move(i, now().stops[i].at + step)\n"],
  [F, "      onKeyUp={() => drag.current || end()}", "      onKeyUp={() => {\n        keyed.current = false\n        if (!drag.current) end()\n      }}"],
  [F, "        delete event.currentTarget.dataset.byHand\n        if (!drag.current) end()", "        delete event.currentTarget.dataset.byHand\n        if (keyed.current && !drag.current) end()\n        keyed.current = false"],
]
