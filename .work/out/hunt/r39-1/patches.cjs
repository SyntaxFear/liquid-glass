module.exports = [
  // B: Hold Button without an icon: after it was held once its words stand 3 px beside the middle
  ['glass-hold-button.tsx', "const ROW = 'flex items-center justify-center gap-1.5'", "// (Where there is no icon again, the place it was in goes too, with its gap.)\nconst ROW = 'flex items-center justify-center gap-1.5 [&>[data-glass-in]:has(>i.hidden)]:hidden!'"],
]
