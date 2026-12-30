module.exports = [
  ['glass-gauge.tsx', 'const say = useWords(format, locale, partOf)', 'const say = useWords(format, locale, (at) => (max > min ? (at - min) / (max - min) : 0))'],
  // Round as the area is at the side they stand on.
  ['glass-scroll-area.tsx', "place: 'inset-x-0 top-0', band: 'h-8'", "place: 'inset-x-0 top-0', band: 'h-8 rounded-t-[inherit]'"],
  ['glass-scroll-area.tsx', "place: 'inset-x-0 bottom-0', band: 'h-8'", "place: 'inset-x-0 bottom-0', band: 'h-8 rounded-b-[inherit]'"],
  ['glass-scroll-area.tsx', "place: 'inset-y-0 start-0', band: 'w-8'", "place: 'inset-y-0 start-0', band: 'w-8 rounded-s-[inherit]'"],
  ['glass-scroll-area.tsx', "place: 'inset-y-0 end-0', band: 'w-8'", "place: 'inset-y-0 end-0', band: 'w-8 rounded-e-[inherit]'"],
  // Its own label stands, where a Field around several wheels would give the first of them the Field's (as Duration Picker does it).
  ['glass-wheel-picker.tsx', "      {...rest}\n      ref={hold}\n      role=\"listbox\"", "      {...rest}\n      id={rest.id ?? key}\n      aria-labelledby={rest['aria-labelledby'] ?? (rest['aria-label'] ? (rest.id ?? key) : undefined)}\n      ref={hold}\n      role=\"listbox\""],
]
