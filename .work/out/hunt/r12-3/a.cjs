module.exports = async ({ open }) => { for (const touch of process.env.PH ? [true] : [false]) { const h = await open('site', { gl: true, touch }), n = touch ? 'p' : 'd'
  await h.wait(2500); console.log(h.errs.slice(0, 5).join('\n')); console.log(await h.p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight] + ''))
  for (const id of ['top', 'stats', 'slides', 'article', 'table', 'dark', 'faq', 'tint', 'foot']) { await h.p.evaluate((id) => { const e = document.getElementById(id); scrollTo(0, e ? e.getBoundingClientRect().top + scrollY - 110 : 0) }, id); await h.wait(2200); await h.shot(n + '-' + id) }
  console.log(h.errs.length); await h.close() } }
