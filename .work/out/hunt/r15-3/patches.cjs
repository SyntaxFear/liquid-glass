module.exports = [
  // stack={false}: three answers in a row
  ['glass-dialog.tsx', "*:grow *:basis-[calc(50%-5px)]'", "*:grow ' + (stack === false ? '*:basis-0' : '*:basis-[calc(50%-5px)]')"],
  // px-0 (and h-*) of yours on an item
  ['glass-button-group.tsx', "import { hugs, onlyChild, settled } from './glass-parts'", "import { giveWay, hugs, onlyChild, settled } from './glass-parts'"],
  ['glass-button-group.tsx', "rounded-full ${items[size]} outline-none", "rounded-full ${giveWay(className, items[size])} outline-none"],
  // the thumbnail of your own is a button named `alt`
  ['glass-lightbox.tsx', "      aria-haspopup=\"dialog\"\n      className={`relative block", "      aria-haspopup=\"dialog\"\n      aria-label={children ? alt || undefined : undefined}\n      className={`relative block"],
  // (keeps Split Button's second part as wide as it is seen today; without this line it becomes 36 px at md, as written)
  ['glass-split-button.tsx', "main: 'pe-2.5', more: 'px-2' }", "main: 'pe-2.5', more: 'px-3' }"],
  ['glass-split-button.tsx', "main: 'pe-3', more: 'px-2.5' }", "main: 'pe-3', more: 'px-3.5' }"],
  ['glass-split-button.tsx', "main: 'pe-3.5', more: 'px-3' }", "main: 'pe-3.5', more: 'px-4.5' }"],
  // a press that began on an event is no press on an empty place
  ['glass-event-calendar.tsx', "    quiet.current = control.isOpen() || ", "    quiet.current = !!(event.target as Element).closest('[data-event-value]') || control.isOpen() || "],
  // a command that was run twice stands once under Recent
  ['glass-command.tsx', "const last = recent.flatMap(", "const last = [...new Set(recent)].flatMap("],
]
