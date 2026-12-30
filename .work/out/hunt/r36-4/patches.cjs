module.exports = [
  // A: App Switcher, the app it began with
  ['glass-app-switcher.tsx', "  const list = useRef<HTMLUListElement>(null)\n", "  const list = useRef<HTMLUListElement>(null)\n  /** The address it began at. */\n  const begun = useRef('')\n  useEffect(() => void (begun.current = location.href), [])\n"],
  ['glass-app-switcher.tsx', "app.value === (given === undefined ? defaultValue : given)) event.preventDefault()", "(given !== undefined ? app.value === given : app.value === defaultValue && [begun.current, (event.currentTarget as HTMLAnchorElement).href].includes(location.href))) event.preventDefault()"],
  // B
  ['glass-app-switcher.tsx', "style={{ width: across * (CELL + GAP) - GAP + 2 * ROOM }}", "style={{ width: `calc(${across * CELL + 2}px + ${(across - 1) * 0.25 + 1.25}rem)` }}"],
  ['glass-app-switcher.tsx', "const GAP = 4\nconst ROOM = 11\n", ""],
  ['glass-app-switcher.tsx', "leading-4 no-underline outline-none", "leading-4 text-inherit no-underline outline-none"],
  ['glass-playlist.tsx', "onClick={() => press(one)}", "onClick={(event) => (event.detail > 1 && now && (audio.current?.currentTime ?? 0) < 0.6 ? undefined : press(one))}"],
  ['glass-word-cloud.tsx', "function widthsOf(words: string[], font: string) {", "function widthsOf(words: string[], font: string, style: string) {"],
  ['glass-word-cloud.tsx', "pen.font = `600 100px ${font}`", "pen.font = `${style} 600 100px ${font}`"],
  ['glass-word-cloud.tsx', ": words[i].text)), place.font)", ": words[i].text)), place.font, room.current ? getComputedStyle(room.current).fontStyle : 'normal')"],
  ['glass-masked-input.tsx', "    const before = was.text\n", "    const before = was.text\n    // (Nothing to give back: it is no Backspace.)\n    if (inputType === 'historyRedo' && el.value === before) return\n"],
]
