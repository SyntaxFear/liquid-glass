const radar = 'glass-radar-chart.tsx'
module.exports = [
  // 1, 2: radar-chart: names measured in the case the page gives them, and drawn at the letter spacing and weight they are measured at
  [radar, "    const wide = names.map((name) => widthOf(name, font, false) + 1)\n    const word = names.map((name) => Math.max(0,", "    // (As large letters take more room than small ones: in the case the page gives them.)\n    const cased = room.current ? getComputedStyle(room.current).textTransform : 'none'\n    const drawn = names.map((name) => (cased === 'uppercase' ? name.toLocaleUpperCase(locale) : cased === 'capitalize' ? name.replace(/(^|\\s)\\S/g, (letter) => letter.toLocaleUpperCase(locale)) : name))\n    const wide = drawn.map((name) => widthOf(name, font, false) + 1)\n    const word = drawn.map((name) => Math.max(0,"],
  [radar, "<div aria-hidden className={`absolute inset-0 text-xs ${QUIET}`}>", "<div aria-hidden className={`absolute inset-0 text-xs font-normal tracking-normal ${QUIET}`}>"],
  // 3: every rolling number (Gauge, Money, Stat, Storage Meter, Knob ...): the letters of a unit stay together
  ['glass-counter.tsx', "  for (const ch of str) {\n    if (!isDigit(ch)) {", "  // (Letters stay together: apart, those of an Arabic word do not join and stand the wrong way round, and a Thai or Hindi vowel loses its letter.)\n  for (const ch of str.match(/[0-9]|[^0-9]+/g) ?? []) {\n    if (!isDigit(ch)) {"],
  // 4: gauge: the figure is as large as its hole lets it be, reckoned without a letter spacing of the page
  ['glass-gauge.tsx', 'overflow-hidden rounded-full leading-none font-semibold', 'overflow-hidden rounded-full leading-none font-semibold tracking-normal'],
  // 5: testimonial: in an article (GlassProse, Tailwind's prose) its quote is no quote of the article
  ['glass-testimonial.tsx', 'className: `isolate min-w-0 text-start', 'className: `not-prose isolate min-w-0 text-start'],
  // 6: card-stack: a pile that was emptied keeps nothing of it to fade, or that card lies over the next ones for good
  ['glass-card-stack.tsx', "      taken: was < 0 && scene.top !== null && drawn.current.has(scene.top) ?", "      // (Emptied, there is no pile to fade on: it would lie over the next cards.)\n      taken: top === null ? undefined : was < 0 && scene.top !== null && drawn.current.has(scene.top) ?"],
  // 7: transfer-list: an `empty` of your own stands in the middle of the pane, with room round it, as Tree Table's
  ['glass-transfer-list.tsx', 'className="m-auto py-0" /> : empty', 'className="m-auto py-0" /> : <div className="m-auto p-3">{empty}</div>'],
  // 8: radial-menu: in a list of cards the next card lies over this one, and over the actions that stand out of it
  ['glass-radial-menu.tsx', "  const button = () => root.current?.querySelector<HTMLElement>(':scope > button')", `  // Cards lie over the ones before them, and would lie over the actions: what it stands in comes up with it.
  useLayoutEffect(() => {
    const back: (() => void)[] = []
    for (let up = there ? root.current?.parentElement : null; up && up !== document.body; up = up.parentElement) {
      const el = up
      const { position, zIndex, isolation, transform, scale, translate, rotate, opacity, filter, willChange } = getComputedStyle(el)
      const own = zIndex === '0' || (zIndex === 'auto' && (isolation === 'isolate' || opacity !== '1' || willChange !== 'auto' || [transform, scale, translate, rotate, filter].some((is) => is !== 'none')))
      if (position === 'static' || !own) continue
      const was = el.style.zIndex
      el.style.zIndex = '1'
      back.push(() => (el.style.zIndex = was))
    }
    return () => back.forEach((put) => put())
  }, [there])

  const button = () => root.current?.querySelector<HTMLElement>(':scope > button')`],
  // 9: pdf-viewer: the unseen words are the paper's, whatever the page does to its own
  ['glass-pdf-viewer.tsx', 'origin-top-left cursor-text leading-none text-transparent [font-family:sans-serif]', 'origin-top-left cursor-text leading-none font-normal tracking-normal text-transparent normal-case [font-family:sans-serif]'],
]
