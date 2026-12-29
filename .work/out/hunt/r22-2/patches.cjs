module.exports = [
  // A picked seat whose place is no longer on the plan (another hall): let go, as a taken one. One that was never on it (a value before the rows have come) stays.
  ['glass-seat-picker.tsx', "  const before = useRef(gone)\n", "  const before = useRef(gone)\n  const stood = useRef(new Set<string>())\n"],
  ['glass-seat-picker.tsx', "    before.current = gone\n", "    before.current = gone\n    const [on, now] = [stood.current, new Set(names.current.keys())]\n    if (now.size) stood.current = now\n"],
  ['glass-seat-picker.tsx', "gone.has(id) && !was.has(id))", "(gone.has(id) && !was.has(id)) || (now.size > 0 && on.has(id) && !now.has(id)))"],
  ['glass-seat-picker.tsx', "  }, [gone, goneLabel])", "  }, [gone, goneLabel, rows])"],
  // Gauge: a letter is wider than a figure, and M, W and % wider still; the sign of a degree is wider than a point.
  ['glass-gauge.tsx', "(/[.,'’°\\s٬٫]/.test(one) ? 0.4 : 1)", "(/[.,'’\\s٬٫]/.test(one) ? 0.4 : one === '°' ? 0.7 : /[MW%]/.test(one) ? 1.6 : /[mw]/.test(one) ? 1.4 : /\\p{Lu}/u.test(one) ? 1.2 : 1)"],
  ['glass-storage-meter.tsx', "<span className={`ms-1.5 shrink-0 tabular-nums ${QUIET}`}>{size}</span>", "<bdi className={`ms-1.5 shrink-0 tabular-nums ${QUIET}`}>{size}</bdi>"],
]
