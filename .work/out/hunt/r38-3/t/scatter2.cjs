const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); let p
  if (!process.env.ONLY || process.env.ONLY === 'scatter') {
    p = await open('s/Scatter', { nogl: false })
    await put(p, '{group:"name", data: window.P.data.slice(0,5)}'); await calm(p, 800); await put(p, '{data: [...window.P.data].reverse()}'); await S(p, 'scatter one group each, sorted anew')
    const svg = await p.locator('[data-rig] svg.absolute').boundingBox(); await p.mouse.move(svg.x + 300, svg.y + 120); await calm(p, 800); await put(p, '{group:"place", data: Array.from({length:12},(_, i)=>({name:"House "+i, km:i%11, price: 50+i*30, place:["Sea","Town"][i%2]}))}'); await calm(p, 1200)
    console.log(await p.evaluate(() => [document.querySelector('[role=slider]').getAttribute('aria-valuetext'), document.querySelector('[data-glass-reading]')?.innerText, JSON.stringify(window.told.slice(-3))]))
    await p.screenshot({ path: require('path').resolve(__dirname, '..') + '/hover.png' }); await p.done()
  }
  if (!process.env.ONLY || process.env.ONLY === 'watch') {
    p = await open('s/Watch', { nogl: false })
    await S(p, 'watch rest', { keep: true })
    await put(p, { size: 'lg', laps: [21000, 19500, 30000, 9000, 12000, 41000] }); await S(p, 'watch lg six laps', { keep: true })
    await put(p, { laps: [] }); await settle(p, 100); await put(p, { laps: [5000], precision: 0 }); await S(p, 'watch one lap, no parts')
    await put(p, { size: 'sm', variant: 'plain', precision: 1, disabled: true }); await html(p, { lang: 'ar-EG', dir: 'rtl' }); await S(p, 'watch plain sm arabic off', { keep: true })
    await put(p, { variant: 'glass', disabled: false, laps: [1000, 2000, 3000], startLabel: 'Los geht es jetzt wirklich', precision: 2 }); await html(p, { lang: 'de', dir: 'ltr', theme: 'dark' }); await page(p, { width: 210 }); await S(p, 'watch dark narrow', { keep: true })
    await p.done()
  }
}
