module.exports = async ({ open, ok }) => { for (const s of ['Chat', 'Find']) for (const width of [1000, 390]) { const p = await open('place/' + s, { width, height: 500, nogl: s === 'Find' })
  const b = await p.locator('.fixed').first().boundingBox(); if (s === 'Chat') await p.screenshot({ path: `${__dirname}/pic-place-${process.env.PATCH ? 'p' : 'main'}-${width}.png` })
  ok(`${s} at ${width}: as wide as a field is there`, width === 390 ? Math.abs(b.width - 358) < 2 : b.width >= 280, JSON.stringify(b)); await p.done() } }
