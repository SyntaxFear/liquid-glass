// The hunter's server, for either build: TREE=docs (before) | s2 (after)
const fs=require('fs');const src=fs.readFileSync('/home/user/liquid-glass/.work/out/hunt/r2-10/site.cjs','utf8').replace('trees/docs/','trees/'+(process.env.TREE||'docs')+'/')
const m={exports:{}};new Function('exports','require','process','module',src)(m.exports,require,process,m);module.exports=m.exports
