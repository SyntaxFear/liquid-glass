module.exports = [
  // A, story-viewer: a dialog opened from `actions` by the page's own state
  ['glass-story-viewer.tsx', "    const look = () => setBusy(!!el.querySelector('[aria-expanded=true]') || !!el.querySelector(WRITES))\n", "    // (Or a dialog of the page's stands over it: the focus is in another one than ours.)\n    const own = el.closest('[role=dialog]')\n    const look = () => {\n      const at = document.activeElement?.closest('[role=dialog], [role=alertdialog]')\n      setBusy(!!el.querySelector('[aria-expanded=true]') || !!el.querySelector(WRITES) || (!!at && at !== own))\n    }\n"],
  ['glass-story-viewer.tsx', "    el.addEventListener('focusin', look)\n    el.addEventListener('focusout', later)\n", "    document.addEventListener('focusin', look)\n    document.addEventListener('focusout', later)\n"],
  ['glass-story-viewer.tsx', "      el.removeEventListener('focusin', look)\n      el.removeEventListener('focusout', later)\n", "      document.removeEventListener('focusin', look)\n      document.removeEventListener('focusout', later)\n"],
  // onboarding-checklist: an alert dialog in a step is waited for as a dialog is
  ['glass-onboarding-checklist.tsx', "'[data-onboarding-more] [role=dialog]:not([data-closed])'", "'[data-onboarding-more] :is([role=dialog],[role=alertdialog]):not([data-closed])'"],
  // map: its card reads the map under it, also in a popover, a dialog or a sheet (GlassCard hands `backdrop` on, as GlassButton and GlassButtonGroup do)
  ['glass-card.tsx', "  slack?: GlassLayerProps['slack']\n", "  slack?: GlassLayerProps['slack']\n  /** What it reads instead of the page: the nearest element around it with this selector (see GlassLayer's). */\n  backdrop?: GlassLayerProps['backdrop']\n"],
  ['glass-card.tsx', "live = false, slack, optics, className = ''", "live = false, slack, backdrop, optics, className = ''"],
  ['glass-card.tsx', 'live={live} slack={slack} swell={false}', 'live={live} slack={slack} backdrop={backdrop} swell={false}'],
  ['glass-map.tsx', '            role="region"\n', '            role="region"\n            backdrop="[data-glass-map]"\n'],
]
