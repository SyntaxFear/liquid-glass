module.exports = [
  // Flow Diagram: a step the page names in `active` comes into sight, not only one the keys go to
  ['glass-flow-diagram.tsx', "if (!reading.keyed.current || !box || !el || !wider) return", "if ((!reading.keyed.current && root.current?.matches(':hover')) || !box || !el || !wider) return"],
  ['glass-flow-diagram.tsx', "if (more) el.scrollBy({ left: more, behavior: still() ? 'instant' : 'smooth' })\n  }, [now])", "if (more) el.scrollBy({ left: more, behavior: still() ? 'instant' : 'smooth' })\n  }, [now, wider])"],
  // Month Picker: in a narrow field the month is written short, so that its year is there
  ['glass-month-picker.tsx', "const said = { id, 'aria-label': label &&", "const short = value && formatDate(`${value}-01`, locale, { month: 'short', year: 'numeric' })\n  const said = { id, 'aria-label': label &&"],
  ['glass-month-picker.tsx', "className={`min-w-0 flex-1 truncate text-start ${text ? '' : 'font-normal opacity-60'}`}>\n          {text ?? placeholder}", "className={`@container min-w-0 flex-1 truncate text-start [contain-intrinsic-inline-size:8.5em] ${text ? '' : 'font-normal opacity-60'}`}>\n          {text ? <><span className=\"@max-[8em]:hidden\">{text}</span><span className=\"@min-[8em]:hidden\">{short}</span></> : placeholder}"],
]
