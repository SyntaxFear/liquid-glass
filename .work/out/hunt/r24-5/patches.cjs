module.exports = [
  // B download-button: neither an address nor work of yours yet (it is still being fetched): off, in place of saying "Downloaded" of nothing.
  ['glass-download-button.tsx', "    ref: button,\n    onClick: press,", "    ref: button,\n    disabled: rest.disabled || (!href && !onDownload),\n    onClick: press,"],
  // B control-center, a docs demo: one lamp is "1 light on".
  ['glass-control-center-popover.tsx', "`${lit} lights on`", "`${lit} ${lit === 1 ? 'light' : 'lights'} on`"],
]
