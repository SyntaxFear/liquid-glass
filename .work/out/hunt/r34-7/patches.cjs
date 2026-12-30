module.exports = [
  // B cookie-consent: a width of yours (`w-80`, `w-[30rem]`) does nothing
  ['glass-cookie-consent.tsx', 'max-h-[calc(100dvh-1rem)] w-auto overflow-visible!', "max-h-[calc(100dvh-1rem)] ${ownWidth(className) ? '' : 'w-auto'} overflow-visible!"],
  ['glass-cookie-consent.tsx', "${noWider(className, 'sm:max-w-[26rem]')}", "${noWider(className, ownWidth(className) ? 'max-w-[calc(100vw-1rem)]' : 'sm:max-w-[26rem]')}"],
  // B app-switcher: the app that is open, with an `href`, loads its page again ("only closes the pane")
  ['glass-app-switcher.tsx', "    controller.close()\n", "    controller.close()\n    // (Its address would load the page again.)\n    if (app.target !== '_blank' && app.value === now.current) event.preventDefault()\n"],
]
