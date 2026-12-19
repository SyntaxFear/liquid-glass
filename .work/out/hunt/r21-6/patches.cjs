const c = 'src/docs/content.ts'
module.exports = [
  // Sheet
  [c, `\`"content"\`. The grabber is then a button that steps between them.'`, `\`"content"\`. The grabber is then a button that steps between them. It opens at the first one unless \`defaultSnapPoint\` names another.'`],
  [c, `          { name: 'GlassSheet open / defaultOpen / onOpenChange', type: 'UI SDK Drawer', description: 'As on Dialog. The reason is \`swipe\` when it was dragged out.' },
          { name: 'GlassSheet dismissible', type: 'boolean', default: 'true', description: 'Whether Escape, a press outside and a throw can close it.' },`,
    `          { name: 'GlassSheet snapPoint / defaultSnapPoint / onSnapPointChange', type: 'number | string / number | string / (snapPoint, details) => void', description: 'Which of them it rests at: kept by you, or by the sheet.' },
          { name: 'GlassSheet open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open: boolean, details) => void', description: 'As on Dialog. The reason is \`swipe\` when it was dragged out.' },
          { name: 'GlassSheet dismissible', type: 'boolean', default: 'true', description: 'Whether Escape, a press outside and a throw can close it. \`false\` while a form has unsaved changes; \`onDismissAttempt\` then tells you someone tried.' },
          { name: 'GlassSheet controller', type: 'DrawerController', description: 'From \`createDrawerController()\`, in the same file: opens and closes the sheet from anywhere, with no trigger in it.' },`],
  [c, `          { name: 'GlassSheetTrigger asChild', type: 'boolean',`, `          { name: 'GlassSheetContent className', type: 'string', description: 'Classes for the pane: \`w-[min(32rem,calc(100%-1rem))]\` from the bottom and the top, \`w-[min(24rem,calc(100%-3rem))]\` from a side, by default.' },
          { name: 'GlassSheetTrigger material / size / icon / iconPosition / tint / pull', type: 'GlassButton props', description: 'The trigger is a GlassButton: clear glass, \`md\`, by default.' },
          { name: 'GlassSheetTrigger asChild', type: 'boolean',`],
  // Floating Window
  [c, `Drag it by its title bar and let go: it glides on and stops 16 px from the edge of the screen, or, with \`snap\`, goes to the nearest corner. The minus folds it into a pill in its own corner.`,
    `Drag it by its title bar and let go: it stays there, or, thrown, glides on, never nearer than 16 px to the edge of the screen. With \`snap\` it goes to the nearest corner. The minus folds it into a pill in its own corner; what it holds stays mounted there, so a call or a video goes on. Closed, it is taken out of the page.`],
  [c, `Enter takes it to the next corner, and its folded pill is a button too. Nothing needs a drag.'`, `Enter takes it to the next corner, and its folded pill is a button too. At the foot of a narrow screen it has one place, and Enter folds it. Nothing needs a drag.'`],
  // Toast
  [c, `as Show less folds into an arrow, and dismisses every toast.`, `as Show less folds into an arrow, and dismisses every toast but those with \`dismissible: false\`.`],
  [c, `each message is a string, or options with a description and an action.`, `each message is a string, or options with a description and an action, or, for \`success\` and \`error\`, a function that is given the result or the error and returns one.`],
  [c, `a Promise returned from it keeps the toast open and the button pending until it settles. A \`cancel\` is`, `a Promise returned from it keeps the toast open and the button pending until it settles; if it fails, the toast stays. A \`cancel\` is`],
  [c, `(\`timeout\`, \`swipe\`, \`close-press\`, \`escape-key\`, \`action\`)`, `(\`timeout\`, \`swipe\`, \`close-press\`, \`escape-key\`, \`action\`, or \`imperative\`: your own code, or Clear)`],
  [c, `a second queue, for a second toaster with its own toasts.' },`, `a second queue, for a second toaster with its own toasts. One stack shows at a time: a toast that arrives in one dismisses those of a toaster in another place.' },
          { name: 'GlassToaster pendingAnnouncement', type: 'string', default: "'Loading'", description: 'What a screen reader hears when an action has been pending for a second, in the page\\'s language.' },`],
  // Top Loading Bar
  [c, `description: 'How far it has come, from 0 to 1, where that is known.' },`, `description: 'How far it has come, from 0 to 1, where that is known. It counts only after a \`start\` (or in a \`track\`).' },`],
  // Progress Circle
  [c, `up to ten at \`xs\`, twenty at \`md\` and \`lg\`.`, `up to ten at \`xs\`, fourteen at \`sm\`, twenty at \`md\` and \`lg\`.`],
]
