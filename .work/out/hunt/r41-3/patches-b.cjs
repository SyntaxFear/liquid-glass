module.exports = [
  ['glass-flip-clock.tsx', '`[:where(&)]:inline-block min-h-fit', "`${/(^|\\s)!?mx?-auto/.test(className) ? '[:where(&)]:block' : '[:where(&)]:inline-block'} min-h-fit"],
  ['glass-gradient-picker.tsx', '`[:where(&)]:inline-flex ${noWider(className)} ${givesWay(className)}`', "`${inline(className)} ${/(^|\\s)!?mx?-auto/.test(className) ? hugs(className) : ''} ${noWider(className)} ${givesWay(className)}`"],
  ['glass-gradient-picker.tsx', 'givesWay, ', 'givesWay, hugs, inline, '],
]
