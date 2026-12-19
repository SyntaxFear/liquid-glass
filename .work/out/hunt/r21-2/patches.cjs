const D = 'src/docs/content.ts'
module.exports = [
  [D, `{ name: 'highlightClassName', type: 'string', default: "'bg-white dark:bg-neutral-700'", description: 'Classes of the resting pill; its background is the lens colour.' }`,
    `{ name: 'highlightClassName', type: 'string', description: 'Classes of the resting pill; its background is the lens colour. Without it the pill is a soft shade on \`hybrid\` and \`frosted\`, and \`bg-white dark:bg-neutral-700\` on \`liquid\`. With it the tabs are \`liquid\`, unless you give a \`surface\`.' }`],
  [D, `the track covers it and the labels turn a shade stronger, so the options read.`,
    `the track covers it, so the options read; on \`liquid\` the labels turn a shade stronger too.`],
  [D, `It goes from 256 to 64 px in 250 ms. Begin each row`,
    `It goes from 256 to 64 px in 250 ms; in a window under 768 px it is a sheet, which the trigger opens. Begin each row`],
  [D, `On the last step \`type="submit"\` sends the form. Apple\\'s blue`,
    `On the last step \`type="submit"\` sends the form; with neither that nor an \`onClick\` it is disabled there. Apple\\'s blue`],
  [D, `what it resolves with is ranked, not filtered again.`,
    `what it resolves with is ranked, not filtered again. If it rejects, nothing is shown for it: catch the error in it to say so.`],
  ['src/components/liquid-glass/glass-form.tsx',
    `The Switch, Checkbox, RadioGroup and RangeSlider of the kit
// hold their value themselves, and a reset leaves them: give them a new \`key\` in \`onReset\`.`,
    `Switch, Checkbox, RadioGroup and RangeSlider go back
// with the rest; a value you keep yourself stays as you say: set it in \`onReset\`.`],
]
