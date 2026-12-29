module.exports = [
  ['glass-map.tsx', 'flyTo(toView(to.x, inWorld(to.y), z), true, at)\n', '// (Shown, and not looked elsewhere: in another size it begins where it began, with this place in sight.)\n      const kept = home\n      flyTo(toView(to.x, inWorld(to.y), z), true, at)\n      home = kept\n'],
  ['glass-map.tsx', 'const show = () => {\n      const foot', 'const show = (at: boolean) => {\n      const foot'],
  ['glass-map.tsx', 'if (live.current?.ready()) return show()\n    live.current?.once(show)', 'if (live.current?.ready()) show(at)\n    live.current?.once(() => show(true))'],
]
