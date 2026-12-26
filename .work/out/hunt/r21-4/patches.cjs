module.exports = [
  ['src/components/liquid-glass/glass-input.tsx', `    const { validity } = target as HTMLInputElement
    const mine = match === undefined ? validity?.valid === false : typeof match === 'string' && !!validity?.[match]
`, `    const { validity } = target as HTMLInputElement
    // (A field of parts, a date's, sends one for each, and the Field reads the first alone. What a script said is
    // \`customError\` here whatever it is, a half typed date too: there the Field's own error, which knows, brings it in.)
    if (anchor.current?.closest('[data-slot="field"]')?.querySelector(':is(input,select,textarea):invalid') !== target) return
    const mine = match === undefined ? validity?.valid === false : typeof match === 'string' && (validity?.customError ? !!carrier : !!validity?.[match])
`],
  ['src/docs/content.ts', `import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass/glass-popup'

const popup = useGlassPopup()

<MenuTrigger`, `import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass/glass-popup'

const popup = useGlassPopup()

<Menu>
<MenuTrigger`],
  ['src/docs/content.ts', `  <div role="menu">
    <MenuItem style={{ '--glass-i': 0 }}>Rename</MenuItem>
    <MenuItem style={{ '--glass-i': 1 }}>Duplicate</MenuItem>
  </div>
</MenuContent>\``, `  <div data-glass-list="">
    <MenuItem style={{ '--glass-i': 0 }}>Rename</MenuItem>
    <MenuItem style={{ '--glass-i': 1 }}>Duplicate</MenuItem>
  </div>
</MenuContent>
</Menu>\``],
  ['src/docs/content.ts', `\`--glass-i\` is each one\\'s place in the queue.',`, `\`--glass-i\` is each one\\'s place in the queue. They stand together in one element marked \`data-glass-list\`.',`],
  ['src/docs/content.ts', `on today; Escape shuts it, and the focus goes back to its button.`, `on today; Escape shuts it, and the focus goes back to where it was: the part it was opened from, or the button.`],
  ['src/docs/content.ts', `A press on a folder chooses it and opens it, and its chevron only opens it.`, `A press on a folder chooses it and opens or shuts it; its chevron opens or shuts it and chooses nothing.`],
  ['src/docs/content.ts', `The value lists the items that are ticked and hold no others.`, `The value lists the items that are ticked and hold no others. A tree sends nothing with a form by itself: put the value in a hidden input there.`],
  ['src/docs/content.ts', `Values it clicks into, each a dot on the ring.`, `Values it clicks into, each a dot on the ring. Each has to be one of its steps.`],
  ['src/docs/content.ts', `default: '50', description: 'Current value.' }`, `default: '50', description: 'Current value. Without an \`onChange\` it is where the slider begins, and the slider keeps the value itself.' }`],
  ['src/docs/content.ts', `keywords?; disabled? }[]', description: 'The choices, in order. Those with the same \`group\`, next to each other, stand under its name.'`, `keywords?; trailing?; disabled? }[]', description: 'The choices, in order. Those with the same \`group\`, next to each other, stand under its name. \`trailing\` is quiet text at the row\\'s end: a code, a count.'`],
  ['src/docs/content.ts', `keywords?; disabled? }[]', description: 'The choices, in order, as on Combobox.`, `keywords?; trailing?; disabled? }[]', description: 'The choices, in order, as on Combobox.`],
  ['src/docs/content.ts', `'Dots under days, three to a day at most. \`label\``, `'Dots under days, three to a day at most, orange without a \`tone\`. \`label\``],
]
