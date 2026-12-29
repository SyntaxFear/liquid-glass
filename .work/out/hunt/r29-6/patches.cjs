// 1: Icon Panel in a fieldset that is turned off. 2-3: Cascader, a press on the open row (no warning of UI SDK in the console)
// 4: Back to Top in a Sheet: the focus first, then the way up
// 5: Table of Contents, the same in a Sheet. 6: Drawing Canvas, 7: Shortcut Recorder: a reset with `value` and `defaultValue`
module.exports = [
  ['glass-icon-picker.tsx', "${off ? 'opacity-40' : ''} ${corners}", "${off ? 'opacity-40' : 'in-[fieldset:disabled]:pointer-events-none in-[fieldset:disabled]:opacity-40'} ${corners}"],
  ['glass-cascader.tsx', "onValueChange={(next, { event }) => {\n", "onValueChange={(next, { event, cancel }) => {\n                        if (next === null) cancel()\n"],
  ['glass-cascader.tsx', "onValueChange={(next) => onTake(JSON.parse(next ?? chosen) as string[], true)}", "onValueChange={(next, { cancel }) => {\n                if (next === null) cancel()\n                onTake(JSON.parse(next ?? chosen) as string[], true)\n              }}"],
  ['glass-back-to-top.tsx', "box.current.scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' })\n                focusOn(box.current)", "// (The focus first: a Sheet scrolls to what gets it, and would call off the way up.)\n                focusOn(box.current)\n                box.current.scrollTo({ top: 0, behavior: still() ? 'instant' : 'smooth' })"],
  ['glass-table-of-contents.tsx', "const heading = go(id)\n        if (heading) focusOn(heading)", "const heading = document.getElementById(id)\n        if (heading) focusOn(heading)\n        go(id)"],
  ['glass-drawing-canvas.tsx', "if (given !== undefined) return\n    setSteps", "if (given !== undefined) return void (first.current && !sameDrawing(first.current, latest.current) && onValueChange?.(first.current))\n    setSteps"],
  ['glass-shortcut-recorder.tsx', "setKeys(value ?? first)\n", "setKeys(value ?? first)\n    if (value !== undefined && defaultValue !== undefined && defaultValue !== value) onValueChange?.(defaultValue)\n"],
]
