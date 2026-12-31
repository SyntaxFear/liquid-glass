const H = require('./h.cjs')
module.exports = async (x) => { const { p, step, keys, L, log } = await H.start(x, 'gym/App', 'k')
  const tabTo = async (re, back) => { for (let i = 0; i < 25; i++) { const f = await L.foc(p); if (re.test(f)) return; await keys(back ? 'Shift+Tab' : 'Tab') } console.log('!! never reached', re) }
  await tabTo(/Reps/); await log('reps'); await keys('"12'); await log('typed'); console.log(await p.evaluate(() => [document.activeElement.value, document.querySelectorAll('article').length, [...document.querySelectorAll('article')].map(a=>[a.innerText.slice(0,10), a.getBoundingClientRect().x, !!a.closest('[inert]')])])); await keys('Tab'); await log('tab'); await keys('Enter'); await log('enter'); await keys(200); await log('+200'); await keys(1000); await log('+1000'); console.log(await L.tree(p,'main'))
  await p.done() }
