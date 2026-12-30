module.exports = (x) => { const f = require('path').join(process.env.DIR, process.env.W); return require(require('path').resolve(f))(x) }
