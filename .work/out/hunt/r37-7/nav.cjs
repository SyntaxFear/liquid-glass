module.exports = async ({ open, ok, settle }) => {
  const p = await open('app/SReport', { width: 1200, height: 1000, nogl: process.env.GL !== '1', timeout: 40000, wait: 1500 }), see = () => p.evaluate(() => [...document.querySelectorAll('nav a')].filter((a) => a.checkVisibility()).length + ' links, menu ' + !!document.querySelector('button[aria-label=Menu]')?.checkVisibility())
  console.log(await see()); await p.evaluate(() => { ['a', 'b', 'c', 'd'].forEach((x) => window.toast(x)) }); await settle(p, 500); console.log(await see()); await settle(p, 7000); console.log('toasts gone', await see())
  for (const h of ['calls', 'report', 'calls', 'inbox', 'calls']) { await p.evaluate((h) => { location.hash = h }, h); await settle(p, 1500); console.log(h, await see()) } await p.done()
}
