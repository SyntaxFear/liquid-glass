module.exports = [
  ['glass-analog-clock.tsx', '<span className="absolute inset-0 transition-opacity duration-150 starting:opacity-0">', '<span className="absolute inset-0 overflow-clip transition-opacity duration-150 starting:opacity-0">'],
  ['glass-virtual-keyboard-email.tsx', 'defaultValue="mina@example"', 'defaultValue="mina"'],
  ['glass-code-editor.tsx', "byKey.current = !/^(Shift|Control|Alt|Meta)$/.test(event.key)", "// (All of it is marked where one is: nothing goes to its end.)\n    byKey.current = !/^(Shift|Control|Alt|Meta)$/.test(event.key) && !((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a')"],
]
