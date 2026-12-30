const { all } = require('./h.cjs')
module.exports = async ({ open }) => { const plain = (p) => p.evaluate(() => { window.S = { fade: false } }); for (const theme of (process.env.TH ?? 'light').split(',')) await all(open, 'reach', [['Two', { fade: true }, [['slides in', [900, plain]]], { width: 760, height: 700 }]], { theme }) }
