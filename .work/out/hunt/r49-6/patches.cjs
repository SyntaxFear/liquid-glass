module.exports = [
  // A1 pdf-viewer: a page number that was written is gone to as the field is left too, as Number Input and the Gradient Picker's angle do.
  ['glass-pdf-viewer.tsx', "  const jump = (event: ReactKeyboardEvent) => {\n    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return\n    // (No form of its own: it may stand in one of yours, which this must not send.)\n    event.preventDefault()\n    // (In the reader's own digits too.)",
   "  const jump = (event: ReactKeyboardEvent) => {\n    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return\n    // (No form of its own: it may stand in one of yours, which this must not send.)\n    event.preventDefault()\n    take()\n  }\n  // (Also as it is left: the number keys of an iPhone have no return, only Done.)\n  const take = () => {\n    // (In the reader's own digits too.)"],
  ['glass-pdf-viewer.tsx', "                  onBlur={() => setTyped(null)}", "                  onBlur={take}"],
  // copy-button: the icon that goes and the letters that go are not what a finger is on, or a layer round the button takes the click for one outside it.
  ['glass-copy-button.tsx', "  return (\n    <GlassSwap>\n      {said === 'copied' ? (", "  return (\n    <span className=\"pointer-events-none contents\"><GlassSwap>\n      {said === 'copied' ? ("],
  ['glass-copy-button.tsx', "        <Glyph name={said === 'failed' ? 'error' : 'copy'} />\n      )}\n    </GlassSwap>", "        <Glyph name={said === 'failed' ? 'error' : 'copy'} />\n      )}\n    </GlassSwap></span>"],
  ['glass-copy-button.tsx', "        <span>\n          <GlassSwap>{labels[said]}</GlassSwap>", "        <span className=\"pointer-events-none\">\n          <GlassSwap>{labels[said]}</GlassSwap>"],
]
