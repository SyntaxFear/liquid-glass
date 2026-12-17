module.exports = async ({ open }) => { for (const pg of (process.env.PG || 'home,chat,plan,me').split(',')) { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg })
  await h.wait(2500); const H = await h.p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]); console.log(pg, H + '', h.errs.slice(0, 6).join('\n'))
  let i = 0; for (let y = 0; y < H[1] - 200; y += 640) { await h.p.evaluate((y) => scrollTo(0, y), y); await h.wait(1800); await h.shot('a-' + pg + i++) }
  await h.close() } }
