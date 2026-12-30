const { all } = require('./h.cjs')
module.exports = async ({ open }) => { const f = { place: 'Bergen', t: 6 }, st = [['city', { place: 'Nairobi', t: 24 }], ['city only', { place: 'Nairobi' }]]; await all(open, 'sky', ['Img', 'Class', 'Style', 'Ground'].map((s) => [s, f, st]), { theme: process.env.TH ?? 'light' }) }
