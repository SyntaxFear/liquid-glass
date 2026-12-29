const fs = require('fs'), s = fs.readFileSync('/home/user/liquid-glass/src/components/liquid-glass/glass-virtual-list.tsx', 'utf8')
const line = s.split('\n').find((l) => l.startsWith('import') && l.includes("'./glass-parts'"))
module.exports = [
  ['glass-virtual-list.tsx', line, line.replace('{ ', '{ boardHeight, ')],
  ['glass-virtual-list.tsx', "? '' : 'max-h-96'} ${className}`", "? '' : boardHeight(className, 'max-h-96', '[contain-intrinsic-height:24rem]')} ${className}`"],
]
