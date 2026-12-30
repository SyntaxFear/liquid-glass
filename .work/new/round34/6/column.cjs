module.exports = async ({ open, ok }) => {
  const high = (p, s) => p.evaluate((s) => document.querySelector(s).offsetHeight, s)
  let p = await open('column/All', { nogl: true, width: 1000 }); ok('Slide to Confirm keeps its height', (await high(p, '#slide > *')) >= 40, await high(p, '#slide > *')); ok('Map keeps its height', (await high(p, '#map > *')) === 320, await high(p, '#map > *')); ok('Top Loading Bar keeps its height', (await high(p, '#bar')) === 3, await high(p, '#bar')); await p.done()
  p = await open('column/Paper', { nogl: true }); ok('PDF Viewer keeps its height', (await high(p, '#pdf > *')) === 512, await high(p, '#pdf > *')); await p.done()
  p = await open('column/Fill', { nogl: true }); ok('and fills what is left where it is told to', (await high(p, '#map > *')) < 240, await high(p, '#map > *')); await p.done()
}
