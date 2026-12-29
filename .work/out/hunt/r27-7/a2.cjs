module.exports = async ({ open, settle }) => {
  const p = await open('a2/Read', { nogl: true, height: 700 })
  const s = () => p.evaluate(() => { const a = document.querySelector('article').getBoundingClientRect(); return [scrollY, a.top, a.height, document.querySelector('[data-p=art]').style.getPropertyValue('--glass-scroll-progress'), Math.max(0, -a.top) / (a.height - innerHeight)] })
  await p.mouse.move(400, 400); await p.mouse.wheel(0, 900); await settle(p, 400); console.log(await s())
  await p.evaluate(() => document.querySelector('#more').click()); await settle(p, 400); console.log(await s()); await p.done()
}
