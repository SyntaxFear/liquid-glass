const { places } = require('./places.cjs'); module.exports = async (x) => { for (const c of process.env.C.split(',')) { console.log('=====', c); await places(x, c) } }
