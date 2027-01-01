module.exports = [['glass-code-editor.tsx', `(field ? field.props(mine) : mine) as TextareaHTMLAttributes<HTMLTextAreaElement>\n`, `(field ? field.props(mine) : mine) as TextareaHTMLAttributes<HTMLTextAreaElement>\n  // (In a Field that has no label of its own the name of the file is still its name.)\n  if (field && !rest.id && !props['aria-label'] && !props['aria-labelledby']) Object.assign(props, named ? { 'aria-labelledby': \`\${id}-title\` } : { 'aria-label': labels.editor })\n`],
  ['glass-booking-slots.tsx', `    if (within.current && document.activeElement?.matches('body, :disabled')) optionOf(stop)?.focus()\n`, `    if (!within.current || !document.activeElement?.matches('body, :disabled')) return
    if (stop || !now.length) return optionOf(stop)?.focus()
    // (None of this day is free any more: the day has it, and another is one arrow away.)
    within.current = false
    root.current?.querySelector<HTMLElement>('[role=gridcell][tabindex="0"]')?.focus()\n`]]
