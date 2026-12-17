// [file, from, to]
module.exports = [
  // 1: reels that start at now start within min and max
  ['glass-date-reel.tsx', "  const [start] = useState(() => (value === undefined && defaultValue === undefined ? nowValue(mode, minuteStep) : defaultValue))\n", "  const [start] = useState(() => (value === undefined && defaultValue === undefined ? within(nowValue(mode, minuteStep), min, max) : defaultValue))\n"],
  ['glass-date-reel.tsx', "/** Calls `change` whenever the page's language", "/** The nearest value `min` and `max` allow, each of which may be a day alone. (A year reel ends with them: past its end it would show another year than the value's.) */\nconst within = (at: string, min?: string, max?: string) => {\n  const to = (end: string) => (end + at.slice(end.length)).slice(0, at.length)\n  return min && at < to(min) ? to(min) : max && at > to(max) ? to(max) : at\n}\n/** Calls `change` whenever the page's language"],
  ['glass-date-reel.tsx', "Left out, the reels start at now. */", "Left out, the reels start at now, or at the nearest that `min` and `max` allow. */"],
  // 1b: the same for a value that is null: the parts nobody has turned yet
  ['glass-date-reel.tsx', "change: Partial<Record<Type, number>>) {\n  const now = new Date()\n", "change: Partial<Record<Type, number>>, now: Date) {\n"],
  ['glass-date-reel.tsx', "    reel.setValue(compose(segmentsRef.current, mode, { [type]: v }))\n", "    reel.setValue(compose(segmentsRef.current, mode, { [type]: v }, reels.now()))\n"],
  ['glass-date-reel.tsx', "{ [spec.type]: valueAt(spec, to) }))", "{ [spec.type]: valueAt(spec, to) }, reels.now()))"],
  ['glass-date-reel.tsx', "  commit: (type: Type, value: number) => void = () => {}\n", "  commit: (type: Type, value: number) => void = () => {}\n  /** What a part that is still empty takes: now, within `min` and `max`. */\n  now = () => new Date()\n"],
  ['glass-date-reel.tsx', "  reels.commit = (type, v) => {\n", "  reels.now = () => (mode === 'time' ? new Date() : new Date(within(nowValue('datetime', 1), min, max)))\n  reels.commit = (type, v) => {\n"],
  // 2 (B): a number that rounds to nothing has no minus
  ['glass-counter.tsx', "new Intl.NumberFormat(locales, format).format(value)", "new Intl.NumberFormat(locales, { signDisplay: 'negative' as 'auto', ...format }).format(value)"],
  ['glass-stat.tsx', "new Intl.NumberFormat(locale, format).format)", "new Intl.NumberFormat(locale, { signDisplay: 'negative' as 'auto', ...format }).format)"],
  ['glass-number-ticker.tsx', "new Intl.NumberFormat(locale, { ...(compact", "new Intl.NumberFormat(locale, { signDisplay: 'negative' as 'auto', ...(compact"],
]
