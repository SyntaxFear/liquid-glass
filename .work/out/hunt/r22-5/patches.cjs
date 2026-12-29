module.exports = [
  ['glass-masonry-grid.tsx', "'gap-3'} ${className}`}", "'gap-3'} [&>:is(.h-full,.size-full)]:h-auto ${className}`}"],
  ['glass-bento-grid.tsx', "[&>:is(img,video)]:absolute [&>:is(img,video)]:inset-0 [&>:is(img,video)]:size-full [&>:is(img,video)]:object-cover", "[&>:is(img,video,[data-glass-image])]:absolute [&>:is(img,video,[data-glass-image])]:inset-0 [&>:is(img,video,[data-glass-image])]:size-full [&>:is(img,video)]:object-cover"],
  ['glass-shopping-cart.tsx', "placed, QUIET } from './glass-parts'", "placed, QUIET, useHeld } from './glass-parts'"],
  ['glass-shopping-cart.tsx', "  const quantity = howMany(item)\n", "  const quantity = howMany(item)\n  // (Yours, but for the moment until you have answered: four quick presses are four, however late your server is.)\n  const [seen, change, now] = useHeld(quantity, quantity, (next) => onQuantityChange?.(item.id, next))\n"],
  ['glass-shopping-cart.tsx', 'draft ? draft.value : quantity}', 'draft ? draft.value : seen}'],
  ['glass-shopping-cart.tsx', 'if (counts && next !== quantity) onQuantityChange(item.id, next)', 'if (counts && next !== now.current) change(next)'],
  ['glass-marquee.tsx', "*:shrink-0 ${upright ? 'flex-col' : ''}`", "*:shrink-0 ${upright ? 'flex-col' : '[&>.w-full]:w-80'}`"],
]
