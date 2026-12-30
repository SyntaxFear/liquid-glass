module.exports = [
  ['glass-scroll-progress.tsx', 'pointer-events-none inset-x-0 h-[3px] overflow-x-clip', 'pointer-events-none inset-x-0 h-[3px] shrink-0 overflow-x-clip'],
  ['glass-booking-slots.tsx', 'useValue(given, defaultValue ?? null, onValueChange as ((value: string | null) => void) | undefined)', 'useValue<string | null>(given, defaultValue ?? null, (next) => {\n    // (A reset to none is no time that was pressed: only who keeps the value has to hear of it.)\n    if (next !== null || given !== undefined) onValueChange?.(next as string)\n  })'],
]
