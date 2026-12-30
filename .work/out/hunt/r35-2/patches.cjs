module.exports = [
  ['glass-item.tsx', "'min-w-0'} flex-1 rounded-[inherit] ${selected", "'min-w-0'} flex-1 rounded-[inherit] text-start ${selected"],
  ['glass-item.tsx', '<div id={`${id}-about`} className={`font-normal ', '<div id={`${id}-about`} className={`font-normal [&_a]:relative '],
  ['glass-drawing-canvas.tsx', 'children !== null && children !== false', "children !== null && children !== false && children !== ''"],
  ['glass-code-editor.tsx', "title !== null && title !== ''", "title !== null && title !== false && title !== ''"],
  // (An opacity lies over the name's spread press.)
  ['glass-leaderboard.tsx', 'max-w-full text-[13px] leading-[18px] wrap-anywhere opacity-70', 'pointer-events-none max-w-full text-[13px] leading-[18px] wrap-anywhere opacity-70 [&_:is(a,button)]:pointer-events-auto'],
  ['glass-leaderboard.tsx', '<span className="opacity-70">{score(one)}</span>', '<span className="pointer-events-none opacity-70">{score(one)}</span>'],
  // (100cqw of the box itself is that of what is around it, or of the window: said by a child, it is the box's own.)
  ['glass-heatmap.tsx', "height: layout?.height ?? (days ? `calc(${rows.length} * clamp(${LEAST}px, (100cqw - ${DAYS}px) / ${Math.max(1, wide)}, ${DAY}px) + ${NAMES}px)` : rowOf(rows.length) * rows.length + NAMES)", 'height: layout?.height ?? (days ? (some ? undefined : NAMES) : rowOf(rows.length) * rows.length + NAMES)'],
  ['glass-heatmap.tsx', '        {!some && <div className="grid h-full min-h-24', '        {days && !layout && some && <div style={{ height: `calc(${rows.length} * clamp(${LEAST}px, (100cqw - ${DAYS}px) / ${Math.max(1, wide)}, ${DAY}px) + ${NAMES}px)` }} />}\n        {!some && <div className="grid h-full min-h-24'],
]
