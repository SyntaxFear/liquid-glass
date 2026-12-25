const [t,f,engine]=process.argv.slice(2);require('./lib.cjs').run(t,require(require('path').resolve(f)),{engine})
