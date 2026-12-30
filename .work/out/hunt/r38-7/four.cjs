const { all } = require('./h.cjs')
module.exports = async ({ open }) => { const plain = (p) => p.evaluate(() => { window.S = { ...window.S, fade: false } })
  for (const theme of (process.env.TH ?? 'light').split(',')) { const L = []
    for (const s of ['Shut', 'Big', 'Radials', 'Isle', 'Appy', 'Grad', 'Mon']) { L.push([s, { fade: true }, [['fade', [1200, plain]]]]); L.push([s, { hidden: true }, [['shown', { hidden: false }]]]); L.push([s, { dialog: true, fade: true }, [['dialog fade', [1200, plain]]]]); if (/Shut|Big/.test(s)) L.push([s, {}, [['zoom', { zoom: 1.25 }], ['to dialog', { dialog: true }]]]) }
    await all(open, 'four', L, { theme }) } }
