module.exports = [
  ['glass-time-picker.tsx', "  const off = !!useFieldControl()?.disabled || disabled\n", "  const off = !!useFieldControl()?.disabled || disabled\n  // (UI SDK keeps what was typed in the hours of the old clock: 03 PM would read 03 on one of 24.)\n  useLayoutEffect(() => void (value && field.setValue(value)), [hourCycle, locale])\n"],
  ['glass-date-picker.tsx', "import { useId, useRef,", "import { useId, useLayoutEffect, useRef,"],
  ['glass-date-picker.tsx', "  const first = defaultValue ?? null\n", "  useLayoutEffect(() => void (value && field.setValue(value)), [hourCycle, locale])\n  const first = defaultValue ?? null\n"],
  ['glass-date-reel.tsx', "  const thisYear = new Date().getFullYear()\n", "  useLayoutEffect(() => void (ctl.getValue() && ctl.setValue(ctl.getValue())), [hourCycle, names, mode])\n  const thisYear = new Date().getFullYear()\n"],
]
