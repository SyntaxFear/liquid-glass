module.exports = [
  ['glass-parts.tsx', "  const controlled = value !== undefined\n  const latest = useRef(onChange)", "  const controlled = value !== undefined\n  // (Yours until it is `undefined`: what is shown then stays, as UI SDK keeps it for the form.)\n  if (controlled && !Object.is(own, value)) setOwn(value)\n  const latest = useRef(onChange)"],
  ['glass-combobox.tsx', "  const current = value !== undefined ? value : chosen\n", "  if (value !== undefined && value !== chosen) setChosen(value)\n  const current = value !== undefined ? value : chosen\n"],
]

module.exports.push(
  ['glass-toast.tsx', "        {children ??\n          ((item) => (\n            <GlassToast>", "        {(item, state) => (\n          <Dismissible.Provider value={item.dismissible !== false}>\n            {children ? children(item, state) : (\n            <GlassToast>"],
  ['glass-toast.tsx', "              <GlassToastAction />\n            </GlassToast>\n          ))}", "              <GlassToastAction />\n            </GlassToast>\n            )}\n          </Dismissible.Provider>\n        )}"],
  ['glass-toast.tsx', "function ToastCorner({ label }: { label: string }) {\n  return (", "const Dismissible = createContext(true)\nfunction ToastCorner({ label }: { label: string }) {\n  if (!useContext(Dismissible)) return null\n  return ("],
)
module.exports.push(
  ['glass-video-player.tsx', "  const choices = speeds.length > 0 || captions.tracks.length > 0 || can.pip\n", "  // (Without them the menu holds only what has no room in the pill: where all has room there is none.)\n  const choices = speeds.length > 0 || captions.tracks.length > 1\n"],
  ['glass-video-player.tsx', "          {choices && (\n            <GlassMenu ", "          {(\n            <GlassMenu "],
  ['glass-video-player.tsx', "${CONTROL} ${speeds.length ? WORD : ''}`}", "${CONTROL} ${speeds.length ? WORD : ''} ${choices ? '' : can.pip ? '@min-[640px]:hidden' : '@min-[480px]:hidden'}`}"],
  ['glass-video-player.tsx', "                    <GlassMenuSeparator />\n                    {menu.width < 480 && captions", "                    {choices && <GlassMenuSeparator />}\n                    {menu.width < 480 && captions"],
)
