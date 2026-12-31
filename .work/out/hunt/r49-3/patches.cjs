module.exports = [
  ['glass-viewer-360.tsx', "moved: boolean; way:", "moved: boolean; played: boolean; way:"],
  ['glass-viewer-360.tsx', "    begin()\n    const { at } = turn.current\n    hand", "    const played = playing\n    begin()\n    const { at } = turn.current\n    hand"],
  ['glass-viewer-360.tsx', "moved: false, way:", "moved: false, played, way:"],
  ['glass-viewer-360.tsx', "if (event.type === 'pointercancel') return letGo(d.before)", "if (event.type === 'pointercancel') {\n      letGo(d.before)\n      return setPlaying(d.played)\n    }"],
  ['glass-shopping-cart.tsx', 'variant="soft"\n            className="w-28"', "variant=\"soft\"\n            // (Three figures and more need a wider field.)\n            className={((draft ? draft.value : seen) ?? 0) > 99 ? 'w-36' : 'w-28'}"],
]
