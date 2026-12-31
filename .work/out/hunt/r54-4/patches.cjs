module.exports = [
  // App Switcher: a cell as wide as a name of one long word needs (84 px hold ten letters, 104 px fourteen).
  ['glass-app-switcher.tsx', "const CELL = 84\n", "const CELL = 84\n/** The same where a name has a word of more than ten letters (`Presentations`), or it would be torn. */\nconst wide = (apps: readonly GlassApp[]) => (apps.some((app) => app.label.split(/[\\s-]+/).some((word) => [...word].length > 10)) ? 104 : CELL)\n"],
  ['glass-app-switcher.tsx', 'across * CELL + 2', 'across * wide(apps) + 2'],
  ['glass-app-switcher.tsx', 'className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-1"', 'className="grid gap-1" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${wide(apps)}px, 1fr))` }}'],
]
