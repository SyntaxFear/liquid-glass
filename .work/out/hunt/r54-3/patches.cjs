module.exports = [
  // form: a refused field whose first button is disabled (the first hour of a day that is taken) gets the focus on one that can take it
  ['glass-form.tsx', `const FOCUSABLE = 'input:not([type=hidden]), textarea, select, button, [tabindex="0"]'`, `const FOCUSABLE = ':is(input:not([type=hidden]), textarea, select, button, [tabindex="0"]):not(:disabled)'`],
]
