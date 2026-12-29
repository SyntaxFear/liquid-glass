// Story Viewer: the box that slides is as wide as all the people in it, so it is never wholly out of view (a box out of view is left out of the picture behind the glass, with all in it).
const f = 'src/components/liquid-glass/glass-story-viewer.tsx'
module.exports = [
  [f, 'const width = track.current?.offsetWidth ?? 1', 'const width = frame.current?.offsetWidth ?? 1'],
  [f, 'className={`absolute inset-0 cursor-pointer touch-none', 'className={`absolute inset-y-0 start-0 cursor-pointer touch-none'],
  [f, 'style={{ translate: `calc(${index} * var(--story-way) * (100% + ${GAP}px) + var(--story-x,0px))` }}', 'style={{ width: `calc(${people.length} * (100% + ${GAP}px))`, translate: `calc(${index / people.length} * var(--story-way) * 100% + var(--story-x,0px))` }}'],
  [f, 'className="absolute inset-y-0 w-full overflow-clip', 'className="absolute inset-y-0 overflow-clip'],
  [f, 'style={{ insetInlineStart: `calc(${i} * (100% + ${GAP}px))` }}', 'style={{ width: `calc(${100 / people.length}% - ${GAP - 0.01}px)`, insetInlineStart: `${(i / people.length) * 100}%` }}'],
]
