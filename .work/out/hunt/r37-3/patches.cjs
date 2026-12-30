module.exports = [
  // 1. app-switcher: a link under the grid that goes elsewhere in an app that changes pages by itself leaves the pane open over the new page
  ['glass-app-switcher.tsx', `<div className="flex flex-col gap-2.5">`, `<div className="flex flex-col gap-2.5" onClick={(event) => !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) && (event.target as Element).closest('a[href]') && controller.close()}>`],
]
