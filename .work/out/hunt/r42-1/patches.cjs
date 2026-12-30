module.exports = [
  // masked-input: all of it chosen and written over is a new beginning, as in an empty field
  ['glass-masked-input.tsx', "    let to = was.at.filter((at) => at < end).length\n", "    let to = was.at.filter((at) => at < end).length\n    // (Written over all that was there: it begins anew, as in an empty field.)\n    if (written && !begin && !after) typed = ''\n"],
  // confetti: put in the middle (`mx-auto`), as every other part since round 41
  ['glass-confetti.tsx', "import { givesWay, isShown, still }", "import { givesWay, inlineFit, isShown, still }"],
  ['glass-confetti.tsx', "className={`[:where(&)]:inline-flex ${givesWay(className)}", "className={`${inlineFit(className)} ${givesWay(className)}"],
  // glass-parts: `mx-auto` asked for a class no stylesheet has: Tailwind finds only what is written out whole
  ['glass-parts.tsx', "`[:where(&)]:${kind}` : kind === 'flex' ?", "(kind === 'flex' ? '[:where(&)]:flex' : '[:where(&)]:grid') : kind === 'flex' ?"],
]
