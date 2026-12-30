module.exports = [
  ['glass-booking-slots.tsx', "  const shown = month ?? (day ?? seen ?? today ?? clocked)?.slice(0, 7)", "  // (Times of somebody else may end before the month that was turned to: without `onMonthChange` nobody can be there.)\n  const past = !!month && !onMonthChange && !!all.length && (month < (min ?? all[0].day).slice(0, 7) || month > (max ?? all.at(-1)!.day).slice(0, 7))\n  const shown = (past ? null : month) ?? (day ?? seen ?? today ?? clocked)?.slice(0, 7)"],
  ['glass-back-to-top.tsx', 'b.top >= a.top && b.bottom <= a.bottom', 'b.top >= a.top && b.bottom - 20 <= a.bottom /* (half a button: a sheet from the top has its handle under the box) */'],
]
