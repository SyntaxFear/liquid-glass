const C = 'src/docs/content.ts'
const T = "How much tint covers what lies behind (0–1). Giving it makes the glass `liquid`; `hybrid` and `frosted` do not take it."
module.exports = [
  // toggle-group
  [C, `description: 'Whether it is on, where your own code keeps each item\\'s state instead of the group\\'s \`value\`.' }`, `description: 'Only for an item that stands by itself, outside a group: whether it is on. In a group its \`value\` decides, and this does nothing.' }`],
  [C, `{ name: 'tint', type: 'number', description: 'How much tint covers what lies behind (0–1).' }`, `{ name: 'tint', type: 'number', description: '${T}' }`],
  // button
  [C, `{ name: 'tint', type: 'number', default: '0.6', description: 'Clear glass only: how much tint covers the backdrop (0–1). Left out, glass with text behind it covers 0.85 and blurs by 3 px, as Card does, so the label reads.' }`, `{ name: 'tint', type: 'number', description: 'Clear glass only: how much tint covers the backdrop (0–1). Giving it makes the glass \`liquid\`; \`hybrid\` and \`frosted\` do not take it. \`liquid\` glass without it covers 0.6, and over text 0.85 with a blur of 3 px, as Card does, so the label reads.' }`],
  [C, `Your element keeps its own props and navigation.'`, `Your element keeps its own props and navigation. A Promise from its \`onClick\` does not make it pending: only the real button waits.'`],
  // button-group
  [C, `{ name: 'tint', type: 'number', default: '0.6', description: 'Clear glass only: how much tint covers the backdrop (0–1).' }`, `{ name: 'tint', type: 'number', description: 'Clear glass only: how much tint covers the backdrop (0–1). Giving it makes the glass \`liquid\`; \`hybrid\` and \`frosted\` do not take it. \`liquid\` glass without it covers 0.6.' }`],
  // action-button
  [C, `          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height 32, 40 or 48 px.' },
          { name: '…rest', type: 'UI SDK Button props', description: 'Passed to UI SDK\\'s Button and on to the \`<button>\`: \`disabled\`,`, `          { name: 'tint', type: 'number', description: 'Clear glass only: how much tint covers the backdrop (0–1). Giving it makes the glass \`liquid\`; \`hybrid\` and \`frosted\` do not take it.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height 32, 40 or 48 px.' },
          { name: '…rest', type: 'UI SDK Button props', description: 'Passed to UI SDK\\'s Button and on to the \`<button>\`: \`disabled\`,`],
  [C, `'With reduced motion the droplet and labels switch without animation, and`, `'With reduced motion the droplet does not move and the labels only fade, and`],
  // slide-to-confirm
  [C, `'**Drag.** The thumb turns to clear glass and bends the fill and the label it passes;`, `'**Drag.** Held, the thumb\\'s glass clears further and bends the fill and the label it passes;`],
  // toggle
  [C, `          'A setting in a list of settings: use Switch.',
          'Several that belong together, such as bold and italic: use Toggle Group.',`, `          'A setting in a list of settings: use Switch.',
          'An answer in a form: use Switch or Checkbox. A form sends nothing for a Toggle.',
          'Several that belong together, such as bold and italic: use Toggle Group.',`],
  [C, `'While it is up: how much tint covers what lies behind (0–1).'`, `'While it is up: how much tint covers what lies behind (0–1). Giving it makes the glass \`liquid\`; \`hybrid\` and \`frosted\` do not take it.'`],
  // split-button
  [C, `Return a promise from \`onAction\` and the button is busy until it settles: a spinner takes the icon\\'s place, \`pendingLabel\` the label\\'s, and neither part takes a press.`, `Return a promise from \`onAction\` and the button is busy until it settles: a spinner takes the icon\\'s place, \`pendingLabel\` the label\\'s, and neither part takes a press. Where it fails the button is simply free again and says nothing, so catch the failure in \`onAction\` and tell it yourself, with a Toast for one.`],
  [C, `{ name: 'tint', type: 'number', description: 'Clear glass: how much tint covers what lies behind (0–1).' },
          { name: 'disabled',`, `{ name: 'tint', type: 'number', description: '${T}' },
          { name: 'disabled',`],
  // floating-action-button
  [C, `Where the window is too low for all of them in one column, they stand in two.`, `Where the window is too low for all of them in one column, they stand in two or more.`],
  [C, `{ name: 'tint', type: 'number', description: 'Clear glass: how much tint covers what lies behind (0–1).' },
          { name: 'pull',`, `{ name: 'tint', type: 'number', description: '${T}' },
          { name: 'pull',`],
  // copy-button
  [C, `'With \`glass\`: how much tint covers what lies behind (0–1).'`, `'With \`glass\`: how much tint covers what lies behind (0–1). Giving it makes the glass \`liquid\`; \`hybrid\` and \`frosted\` do not take it.'`],
  // toolbar
  [C, `{ name: 'GlassToolbarButton showLabel', type: 'boolean', description: 'Writes the name in the bar, beside the icon. Default: where there is no icon.' }`, `{ name: 'GlassToolbarButton showLabel', type: 'boolean', description: 'Writes the name in the bar, beside the icon. Default: where there is no icon. \`GlassToolbarToggle\` and \`GlassToolbarMenu\` take it too.' }`],
  // navbar
  [C, `It takes its own room there, stays 12 px from the top of the window as the page goes by,`, `It takes its own room there, stays 12 px (8 on a phone) from the top of the window as the page goes by,`],
  [C, `'A pill that floats 12 px from the edges, or a strip from side to side.'`, `'A pill that floats 12 px from the edges (8 on a phone), or a strip from side to side.'`],
  // navigation-menu
  [C, `its panels are lists in the bar\\'s sheet, each under its word. Nothing is written twice.`, `its panels are lists in the bar\\'s sheet, each under its word, with the links\\' names alone: descriptions and a card\\'s picture stay out. Nothing is written twice.`],
]
