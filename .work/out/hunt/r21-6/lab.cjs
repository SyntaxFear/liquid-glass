const fs = require('fs'), path = require('path'), lib = require('/home/claude/liquid-glass/.work/tools/lib.cjs'), w = fs.writeFileSync
fs.writeFileSync = (f, d, ...o) => { if (/\.lab\/\d+\/main\.tsx$/.test(f)) { fs.copyFileSync(__dirname + '/scenes.tsx', path.dirname(f) + '/scenes.tsx'); d = "import * as mine from './scenes'\n" + d.replace("?.() ??", "?.() ?? ((mine as any)[d] ? Promise.resolve({ default: (mine as any)[d] }) : null) ??") } return w(f, d, ...o) }
lib.run('main', require(path.resolve(process.argv[2])))
