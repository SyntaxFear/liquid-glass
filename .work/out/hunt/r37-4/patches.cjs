module.exports = [
  // 1, 2. Hotspot's card: out of the page's flow from its first moment (as Tour's), and nothing around it that would be its frame (`translate`), or a phone lets the page out to the card's width, and the page jumps.
  ['glass-hotspot.tsx', "className={`group/glass ${ownWidth(cardClassName)", "className={`group/glass fixed top-0 left-0 ${ownWidth(cardClassName)"],
  ['glass-hotspot.tsx', 'group/spot absolute grid size-8 -translate-1/2 place-items-center', 'group/spot absolute -mt-4 -ml-4 grid size-8 place-items-center'],
  // 3. Heatmap: the lens that was there before the grid faded in takes its picture again.
  ['glass-heatmap.tsx', '<svg ref={svg} aria-hidden width={layout.whole}', '<svg ref={svg} onTransitionEnd={() => pictureAgain(svg.current)} aria-hidden width={layout.whole}'],
  // 4 (B). Popover: the name of your own is the one that is said.
  ['glass-popover.tsx', "${OVER[over]} ${OVER_ROOM[over]}` : OPENED_ROOM} ${className}`}\n      {...rest}", "${OVER[over]} ${OVER_ROOM[over]}` : OPENED_ROOM} ${className}`}\n      {...(rest['aria-label'] && { 'aria-labelledby': '' })}\n      {...rest}"],
  // 5 (B). The demo of Calculator beside a field: the button as tall as the field.
  ['glass-calculator-field.tsx', '<GlassPopoverTrigger>Work out', '<GlassPopoverTrigger className="h-10 px-4">Work out'],
]
