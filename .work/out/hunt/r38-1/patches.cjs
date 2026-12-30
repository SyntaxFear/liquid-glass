module.exports = [
  // B1 sign-in-buttons: side by side without icons the mark lies on the name
  ['glass-sign-in-buttons.tsx', "row && !icon ? 'absolute start-4' : ''", "row && !icon ? 'absolute inset-0 m-auto' : ''"],
  ['glass-sign-in-buttons.tsx', "wrap-anywhere ${row ? 'text-start' : 'text-center'}`", "wrap-anywhere ${row ? 'text-start' : 'text-center'} ${mine && row && !icon ? 'opacity-0' : ''}`"],
  // B2 viewer-360: photos taken away, the button waits for ever
  ['glass-viewer-360.tsx', 'all: done === key }', 'all: !key || done === key }'],
  // B3 onboarding-checklist: all were done, and a step comes or it begins again: none opens
  ['glass-onboarding-checklist.tsx', 'setChosen(next?.value ?? null)', 'setChosen(next?.value)'],
]
