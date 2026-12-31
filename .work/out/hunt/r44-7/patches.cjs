// A1, then B1 (three places of one repair), B2.
module.exports = [
  ['glass-booking-slots.tsx', 'if (target === list.current) optionOf(stop)?.focus()', 'if (target === list.current) optionOf(stop)?.focus({ preventScroll: true })'],
  ...require('./patch-b1.cjs'),
  ['glass-masonry-grid.tsx', 'sizes.observe(item)', "sizes.observe(item, { box: 'border-box' })"],
]
