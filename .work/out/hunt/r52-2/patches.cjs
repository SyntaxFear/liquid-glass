module.exports = [
  // B Font Picker (and Combobox): the press after a choice takes the whole name again
  ['glass-combobox.tsx', 'setChosen(next)\n        onValueChange?.(next)', 'setChosen(next)\n        fresh.current = true\n        onValueChange?.(next)'],
  // B Form: a submit button outside the form (`form="…"`) is no place the visitor has gone on to
  ['glass-form.tsx', "const answer = (said: GlassFormErrors | null, failed = false) => {", "const answer = (said: GlassFormErrors | null, failed = false, by?: HTMLElement | null) => {"],
  ['glass-form.tsx', 'const here = nowhere() || !!form.current?.contains(document.activeElement)', 'const here = nowhere() || document.activeElement === by || !!form.current?.contains(document.activeElement)'],
  ['glass-form.tsx', '(said) => id === running.current && answer(errorsOf(said)),', '(said) => id === running.current && answer(errorsOf(said), false, submitter),'],
  ['glass-form.tsx', 'answer(said, !said)', 'answer(said, !said, submitter)'],
  // B PDF Viewer: that a document asks for its password is said
  ['glass-pdf-viewer.tsx', '<p className="text-[17px] leading-6 font-semibold">{words.passwordTitle}</p>', '<p role="status" className="text-[17px] leading-6 font-semibold">{words.passwordTitle}</p>'],
]
