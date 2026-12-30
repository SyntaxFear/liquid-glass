module.exports = [
  // B1 time-zone-picker (and every list with a second line: Combobox, Multi Select, Country Picker, Address Input …): the two lines of a row begin together in a centred section
  ['glass-field-list.tsx', '<span className="min-w-0">\n          {/* (A letter of another', '<span className="min-w-0 text-start">\n          {/* (A letter of another'],
  // B2 footer: the links of an unfolded group begin where its name does
  ['glass-footer.tsx', 'const all = `not-prose @container/footer ${fills(className)}`', 'const all = `not-prose @container/footer ${fills(className)} [:where(&)]:text-start`'],
  // B3 treemap, candlestick-chart, scatter-plot (every chart): the pointer in a box that is scaled
  ['glass-chart.tsx', "    const box = area.current?.parentElement?.getBoundingClientRect()\n    if (!box) return false\n    keyed.current = false\n    const index = find(x - box.left, y - box.top)", "    const el = area.current?.parentElement\n    const box = el?.getBoundingClientRect()\n    if (!el || !box) return false\n    keyed.current = false\n    // (In a box that is drawn smaller, as a preview, the pointer's px are not the drawing's.)\n    const index = find(((x - box.left) * el.offsetWidth) / (box.width || 1), ((y - box.top) * el.offsetHeight) / (box.height || 1))"],
  // B4 booking-slots: a time that was pressed once, taken back and put there again by the page: its day is shown
  ['glass-booking-slots.tsx', "    if (value && value !== pressed) {\n      setTurned(null)\n      setMonth(null)\n    }", "    if (value !== pressed) {\n      setPressed(null)\n      if (value) {\n        setTurned(null)\n        setMonth(null)\n      }\n    }"],
  // B5 booking-slots (every Calendar, Date Picker): in Japanese, Chinese and Korean the figures of the days have room between them
  ['glass-calendar.tsx', '                        {day.label}', "                        {/* (`16日`: the sign takes the room between two days, and stands in the day's name.) */}\n                        {String(day.label).replace(/[日일]$/, '')}"],
]
