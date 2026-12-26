const C = 'src/docs/content.ts', F = 'src/components/liquid-glass/glass-file-upload.tsx'
const name = (say) => `{ name: 'name', type: 'string', description: '${say}' },\n          { name: 'required', type: 'boolean', default: 'false', description: 'The form is not sent until it is `, old = 'Submits with the form around it under this name.'
module.exports = [
  [C, `with \`aria-checked\`: Space and Enter flip it.'`, `with \`aria-checked\`: Space flips it. Enter sends the form around it, as in a checkbox.'`],
  [C, `{ name: 'label', type: 'string', description: 'Names the group, over its answers. Without one, name the group with \`ariaLabel\`.' }`, `{ name: 'label', type: 'string | null', description: 'Names the group, over its answers. Without one, name the group with \`ariaLabel\`. In a GlassField give \`null\`: then the field\\'s label, \`name\` and messages are the group\\'s. Without that none of them reaches it, and the answer is not sent under the field\\'s name.' }`],
  [C, `and a number with another dial code is not taken. The flags`, `and a number with another dial code can be written but counts as not complete, so the form is not sent with it. The flags`],
  [C, `Page Up and Page Down by ten, Home and End go to the ends of the range.'`, `Page Up and Page Down go ten steps (\`largeStep\`), Home and End to the ends of the range.'`],
  [C, `description: 'What it says; \`Choose files\` where there is no mouse to drop with. On an \`avatar\` only a screen reader says it.' }`, `description: 'What it says. For one file, that is without \`multiple\`, \`Drop a file here, or choose one\`; on a button and where there is no mouse to drop with \`Choose files\` or \`Choose a file\`. On an \`avatar\` only a screen reader says it: \`Choose a picture\`.' }`],
  [C, `its width (24rem by default).' },
          { name: 'wellClassName'`, `its width (24rem by default, 12rem as an \`avatar\`).' },
          { name: 'wellClassName'`],
  [C, name(old) + 'on;', name('Submits with the form around it under this name: `on` while it is on, nothing while it is off.') + 'on;'],
  [C, name(old) + 'checked;', name('Submits with the form around it under this name: `on` while it is checked, nothing while it is not.') + 'checked;'],
  [C, `<GlassFieldError match="customError">\` is the message, and without one the browser shows yours.`, `<GlassFieldError match="customError">\` is the message. An empty \`<GlassFieldError />\` shows the words \`validate\` returned, and without either the browser does.`],
  [F, `Default \`Drop files here, or choose them\`, and \`Choose files\` where there is no mouse to drop with. */`, `Default \`Drop a file here, or choose one\` (\`Drop files here, or choose them\` with \`multiple\`), and \`Choose a file\` or \`Choose files\` on a button and where there is no mouse to drop with. */`],
]
