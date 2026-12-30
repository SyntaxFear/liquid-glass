const HID = "/(^|\\s)hidden(\\s|$)/", PIN = "/(^|\\s)!?(absolute|fixed|sticky)(\\s|$)/"
module.exports = [
  // 1. Wheel Picker with a padding of yours: the band stands in the row with the wheels, as tall with its margins and as wide as they are
  ['glass-wheel-picker.tsx', 'pointer-events-none absolute inset-x-0 z-[1] rounded-xl', 'pointer-events-none relative z-[1] -me-[100%] w-full shrink-0 rounded-xl'],
  ['glass-wheel-picker.tsx', 'style={{ top: HEIGHT / 2 - DATE_REEL.row / 2, height: DATE_REEL.row }}\n        />', 'style={{ height: DATE_REEL.row, marginBlock: (HEIGHT - DATE_REEL.row) / 2 }}\n        />'],
  // 2. `hidden`, `hidden sm:flex`: `inline-flex` stands after `hidden` in Tailwind's sheet and wins
  ['glass-menu.tsx', "${giveWay(className, 'h-12 px-5')} inline-flex shrink-0", "${giveWay(className, 'h-12 px-5')} ${" + HID + ".test(className) ? '' : 'inline-flex'} shrink-0"],
  ['glass-popover.tsx', "${giveWay(className, 'h-12 px-5')} inline-flex shrink-0", "${giveWay(className, 'h-12 px-5')} ${" + HID + ".test(className) ? '' : 'inline-flex'} shrink-0"],
  ['glass-button.tsx', 'const classes = `inline-flex shrink-0', "const classes = `${" + HID + ".test(own) ? '' : 'inline-flex'} shrink-0"],
  ['glass-user-menu.tsx', '`${s.row} ${FITS_PLACE}`', "`${s.row} ${" + HID + ".test(className) ? FITS_PLACE.replace('inline-grid', '') : FITS_PLACE}`"],
  ['glass-user-menu.tsx', 'className={`inline-flex shrink-0', "className={`${" + HID + ".test(className) ? '' : 'inline-flex'} shrink-0"],
  ['glass-radial-menu.tsx', '`isolate inline-flex size-fit', "`isolate ${has('hidden') ? '' : 'inline-flex'} size-fit"],
  ['glass-flip-clock.tsx', '`inline-block min-h-fit', "`${" + HID + ".test(className) ? '' : 'inline-block'} min-h-fit"],
  // 2 and 3. … and `relative` stands after `absolute` and `fixed`
  ['glass-wheel-picker.tsx', '`relative isolate inline-flex min-w-0', "`${" + PIN + ".test(className) ? '' : 'relative'} isolate ${" + HID + ".test(className) ? '' : 'inline-flex'} min-w-0"],
  ['glass-input-group.tsx', 'group/input relative inline-flex ', "group/input ${" + PIN + ".test(className) ? '' : 'relative'} ${" + HID + ".test(className) ? '' : 'inline-flex'} "],
  ['glass-radar-chart.tsx', '`not-prose relative min-w-0', "`not-prose ${" + PIN + ".test(className) ? '' : 'relative'} min-w-0"],
  ['glass-heatmap.tsx', '`not-prose relative min-w-0', "`not-prose ${" + PIN + ".test(className) ? '' : 'relative'} min-w-0"],
  // 4. `fixed bottom-4 inset-x-4`: what is held at both sides is as wide as that, not as the window
  ['glass-parts.tsx', "export const placed = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "/** Held at both sides (`fixed inset-x-4`) a thing is as wide as that: `w-full` would push it out of the window. */\nconst held = (className: string) => /(^|\\s)!?(absolute|fixed)(\\s|$)/.test(className) && /(^|\\s)!?inset-(x-)?[\\d[]/.test(className)\nexport const placed = (className: string) => `${ownWidth(className) || held(className) ? '' : 'w-full'}"],
  ['glass-parts.tsx', "export const fills = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "export const fills = (className: string) => `${ownWidth(className) || held(className) ? '' : 'w-full'}"],
  // 5. Radial Menu: Escape in the middle of a pull, then let go: nothing is chosen
  ['glass-radial-menu.tsx', "      event.stopPropagation()\n      setOpen(false)\n", "      event.stopPropagation()\n      if (hand.current) clearTimeout(hand.current.timer)\n      hand.current = null\n      setOpen(false)\n"],
]
