module.exports=[
// A: the bar wins where both lie on one another (any width, any box) …
['glass-action-bar.tsx',"${has('z') ? '' : 'z-40'}","${has('z') ? '' : 'z-41'}"],
// … and on a phone, where it takes the whole foot, what stands in the corner at its own place goes meanwhile.
['glass-action-bar.tsx','data-folded={folded ? \'\' : undefined}\n          inert','data-folded={folded ? \'\' : undefined}\n          data-glass-foot={open ? \'\' : undefined}\n          inert'],
['glass-floating-action-button.tsx',"/** Over the page at the foot of it,","/** On a phone GlassActionBar takes the whole foot: what stands there goes meanwhile. */\nconst FOOT = 'transition-[opacity,visibility] duration-150 ease-out max-md:in-[body:has([data-glass-foot])]:invisible max-md:in-[body:has([data-glass-foot])]:opacity-0'\n/** Over the page at the foot of it,"],
['glass-floating-action-button.tsx',"${has('bottom') || has('top') ? '' : EDGE}","${has('bottom') || has('top') ? '' : `${EDGE} ${FOOT}`}"],
// A: the figures that roll are changed under a finger; what is gone by the time it lifts counts as a press outside a sheet.
['glass-counter.tsx','white-space:pre}\n.t-reel-col','white-space:pre;pointer-events:none}\n.t-reel-col'],
// B: a finger that rests on the button lets the ring out, and its icon becomes a cross under it.
['glass-radial-menu.tsx','if (icon) return <GlassSwap>{open ? <Glyph name="close" /> : icon}</GlassSwap>','if (icon) return <span className="pointer-events-none contents"><GlassSwap>{open ? <Glyph name="close" /> : icon}</GlassSwap></span>'],
]
