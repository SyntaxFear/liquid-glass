const L = require('./lib39.cjs')
module.exports = async ({ open }) => { for (const n of process.env.N.split(' ')) await L.fresh(open, n) }
