module.exports = [
  ['glass-date-reel.tsx', `    reel.setValue(compose(segmentsRef.current, mode, { [type]: v }, reels.now()))
  }`, `    reel.setValue(compose(segmentsRef.current, mode, { [type]: v }, reels.now()))
    // (Refused by code of yours that draws nothing anew for it, it turns back. One that answers late has this long, in ms.)
    if (value !== undefined) setTimeout(look, 600)
  }`],
  ['glass-date-reel.tsx', `  const root = useRef<HTMLDivElement>(null)
  const [introState`, `  const root = useRef<HTMLDivElement>(null)
  const [, look] = useReducer((n: number) => n + 1, 0)
  const [introState`],
  ['glass-date-reel.tsx', `useMemo, useRef,`, `useMemo, useReducer, useRef,`],
  ['glass-date-range-picker.tsx', `      required={required}
      // (Half`, `      // (One date asks for the other, or the form would go without the one that is seen.)
      required={required || (!value && !!(typed[0] || typed[1])) || undefined}
      // (Half`],
]
