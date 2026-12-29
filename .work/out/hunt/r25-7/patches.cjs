module.exports = [
  ['glass-lyrics.tsx', "  const first = useRef(true)\n  useLayoutEffect(() => {\n    if (!timed) return", "  const first = useRef(true)\n  // (Another song: a hand that was in the one before does not hold this one.)\n  const song = lines.map(({ text }) => text).join('\\n')\n  useLayoutEffect(() => void (free.current = 0), [song])\n  useLayoutEffect(() => {\n    if (!timed) return"],
  ['glass-lyrics.tsx', '[begun, timed, follow])', '[begun, timed, follow, song])'],
  ['glass-control-center.tsx', "row: 'justify-start! gap-[8px]! rounded-full p-[10px]! text-start'", "row: 'justify-start! gap-[8px]! rounded-full p-[10px]! pe-[6px]! text-start'"],
  ['glass-control-center.tsx', 'line-clamp-2 text-[13px] font-semibold wrap-break-word whitespace-normal', 'line-clamp-2 text-[13px] font-semibold wrap-break-word hyphens-auto whitespace-normal'],
  ['glass-pdf-viewer.tsx', "      release(held)\n      held?.replaceChildren()", "      // (A link in it that has focus goes with it: the keys then read on in the reader.)\n      if (held?.parentElement?.contains(window.document.activeElement)) held.closest<HTMLElement>('[role=region]')?.focus({ preventScroll: true })\n      release(held)\n      held?.replaceChildren()"],
]
