// The cells of the picker's board get narrower with their panel (Icon Panel, Emoji Panel); a row of more than six kinds scrolls where it does not fit
module.exports = [
  ['glass-picker-board.tsx', 'className="absolute start-0 flex w-72"', 'className="absolute start-0 flex w-[min(18rem,calc(100%-9px))]"'],
  ['glass-picker-board.tsx', '`grid size-9 cursor-pointer', '`grid h-9 w-1/8 shrink-0 cursor-pointer'],
  ['glass-picker-board.tsx', 'const KINDS = 9', 'const KINDS = 6'],
]
