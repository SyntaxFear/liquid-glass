module.exports = [
  // A1 onboarding-checklist: with a most of yours alone it is no wider than its place (as Playlist, Audio Player, Icon Picker)
  ['glass-onboarding-checklist.tsx', "ownWidth(className) ? '' : 'w-88'}", "ownWidth(className) ? '' : onlyMost(className) ? 'w-[min(22rem,100%)]' : 'w-88'}"],
  ['glass-onboarding-checklist.tsx', "ownWidth, ", "onlyMost, ownWidth, "],
]
