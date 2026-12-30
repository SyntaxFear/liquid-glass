module.exports = [
  // 1 (A) app-switcher
  ['glass-app-switcher.tsx', "if (app.target !== '_blank' && app.value === now.current) event.preventDefault()", "if (app.target !== '_blank' && app.value === now.current && app.value === (given === undefined ? defaultValue : given)) event.preventDefault()"],
  // 2 (B) call-controls: a link or a button in `status` is pressed
  ['glass-call-controls.tsx', '<p role={status ? \'status\' : \'timer\'} className={`max-w-full', '<p role={status ? \'status\' : \'timer\'} className={`*:pointer-events-auto max-w-full'],
  // 3 (B) json-viewer, notification-center, receipt under a `text-center`
  ['glass-notification-center.tsx', '`not-prose flex flex-col ${most}', '`not-prose flex flex-col text-start ${most}'],
  ['glass-receipt.tsx', '`not-prose min-w-0 ${paper', '`not-prose min-w-0 text-start ${paper'],
  ['glass-json-viewer.tsx', '`flex min-w-0 flex-col overflow-clip ${INK}', '`flex min-w-0 flex-col overflow-clip text-start ${INK}'],
]
