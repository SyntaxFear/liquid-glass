module.exports = [
  // B1: a grid with nothing to scroll lets the page go on under the finger and the wheel.
  ['glass-picker-board.tsx', 'overflow-x-hidden overflow-y-auto overscroll-contain text-[24px]', "overflow-x-hidden overflow-y-auto ${tall > view ? 'overscroll-contain' : ''} text-[24px]"],
]
