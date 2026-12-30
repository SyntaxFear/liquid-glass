module.exports = [
  ['glass-code-editor.tsx', 'while (rows[to + way] && Math.abs(', 'while (rows[to + way] && (to === from || Math.abs('],
  ['glass-code-editor.tsx', 'rows[from].offsetTop) < far) to += way', 'rows[from].offsetTop) < far)) to += way'],
  ['glass-flow-diagram.tsx', 'not-prose relative min-w-0 ${fills(className)}', 'not-prose [:where(&)]:relative min-w-0 ${fills(className)}'],
  ['glass-story-viewer.tsx', 'not-prose relative min-w-0 max-w-full ${className}', 'not-prose [:where(&)]:relative min-w-0 max-w-full ${className}'],
  ['glass-cascader.tsx', "`relative flex ${upTo(className, 'w-72')} ${className}`", "`[:where(&)]:relative flex ${upTo(className, 'w-72')} ${className}`"],
  ['glass-drawing-canvas.tsx', "if (hand.left && was) change(hand.left.length ? { ...was, strokes: hand.left } : null)", "// (Ink past the edge, where the rubber cannot go, is nothing once all that is seen of its line is gone.)\n      const [w, h] = [Math.max(was?.width ?? 0, room().width / k), Math.max(was?.height ?? 0, room().height / k)]\n      const left = hand.left?.filter((one) => one.points.some(([x, y, wide]) => x + wide / 2 > 0 && y + wide / 2 > 0 && x - wide / 2 < w && y - wide / 2 < h))\n      if (left && was) change(left.length ? { ...was, strokes: left } : null)"],
  ['glass-flow-diagram.tsx', 'contentClassName="w-full!"', 'contentClassName="w-full! min-w-(--glass-flow-least)!"'],
  ['glass-flow-diagram.tsx', '<div ref={room} className="relative isolate rounded-[14px]', "<div ref={room} style={{ '--glass-flow-least': `${Math.ceil(steps * STEP.least + beside)}px` } as CSSProperties} className=\"relative isolate rounded-[14px]"],
  ['glass-parts.tsx', "export const placed = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "/** (Held at both sides, `fixed inset-x-4`, it is as wide as is between them.) */\nconst held = (className: string) => /(^|\\s)!?(absolute|fixed)(\\s|$)/.test(className) && /(^|\\s)!?inset-(?!y)/.test(className)\nexport const placed = (className: string) => `${ownWidth(className) || held(className) ? '' : 'w-full'}"],
  ['glass-parts.tsx', "export const fills = (className: string) => `${ownWidth(className) ? '' : 'w-full'}", "export const fills = (className: string) => `${ownWidth(className) || held(className) ? '' : 'w-full'}"],
]
