module.exports = [
  ['glass-address-input.tsx', "() => keyOf(now.current), () => {\n    stop()", "() => keyOf(now.current), (waits) => {\n    stop()"],
  ['glass-address-input.tsx', "    filled.current = PARTS.filter((part) => next[part] !== now.current[part])\n    put(next)\n  })", "    // (Only where a message stands, and not for what you put right as it is typed: a form that has said Sent takes what it is told for a change.)\n    filled.current = waits ? [] : PARTS.filter((part) => next[part] !== now.current[part] && root.current?.querySelector(`[data-address=${part}][data-invalid]`))\n    put(next)\n  })"],
  ['glass-cascader.tsx', "asker.current(last.current, { signal: way.signal }).then(", "const [ask, option] = [asker.current, last.current]\n    // (One that throws at once has failed too.)\n    new Promise<GlassCascaderOption[] | void>((settle) => settle(ask(option, { signal: way.signal }))).then("],
]
