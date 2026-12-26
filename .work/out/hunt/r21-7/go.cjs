const [f]=process.argv.slice(2);require('./mylib.cjs').run('main',require(require('path').resolve(f)),{})
