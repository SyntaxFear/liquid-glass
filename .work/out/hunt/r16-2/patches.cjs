module.exports = [
  // A: a command with `onSelect` ran twice: UI SDK calls the item's own onSelect as well as the menu's.
  ['glass-prompt-input.tsx', "items: data(commands), insert", "items: data(commands.map((command) => ({ ...command, onSelect: undefined }))), insert"],
  // B: an empty list, heading or quote passed `required` and was posted.
  ['glass-rich-text-editor.tsx', "if (sent.current) sent.current.value = editor.html()", "// (A list or a heading with no word in it is nothing written.)\n    if (sent.current) sent.current.value = /^(?:<[^>]*>)*$/.test(editor.html()) ? '' : editor.html()"],
]
