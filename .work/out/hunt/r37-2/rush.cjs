// A plan that is filtered by typing, with a slip of the finger; a chart that has nothing while the server is asked. With real glass (without it nothing moves).
module.exports = async ({ open, ok, settle }) => {
  const bars = (p) => p.evaluate(() => [...document.querySelectorAll('svg [data-mark]')].map((e) => e.getAttribute('d') ?? ['x', 'y', 'width'].map((a) => Math.round(+e.getAttribute(a))).join()).join(' '))
  for (const o of [{ width: 1000 }, { width: 390, touch: true, theme: 'dark' }]) {
    const p = await open('rush/Plan', { ...o, wait: 1800 }); const f = p.getByRole('textbox', { name: 'Find' }), first = await bars(p)
    await f.click(); await p.keyboard.type('trukc', { delay: 130 }); await settle(p, 400); for (let i = 0; i < 5; i++) { await p.keyboard.press('Backspace'); await settle(p, 120) }
    await settle(p, 2500); const now = await bars(p); ok(`${o.width}: all six at their places again`, now === first, `\n  ${first}\n  ${now}`); if (process.env.SHOT) await p.screenshot({ path: `${__dirname}/r${o.width}.png` })
    await p.keyboard.type('boat', { delay: 130 }); await settle(p, 2000); const two = await bars(p); await p.reload(); await settle(p, 1500); await p.getByRole('textbox', { name: 'Find' }).fill('boat'); await settle(p, 2500); const fresh = await bars(p); ok(`${o.width}: and later filters`, two === fresh, `\n  ${fresh}\n  ${two}`); await p.done()
  }
  const p = await open('rush/Sold', { width: 1000, wait: 2200 }); const week = await bars(p); await p.getByRole('button', { name: 'Last week' }).click(); await settle(p, 500); await p.getByRole('button', { name: 'This week' }).click(); await settle(p, 2800); const now = await bars(p); ok('chart: this week again', now === week, `\n  ${week.slice(0, 300)}\n  ${now.slice(0, 300)}`); if (process.env.SHOT) await p.screenshot({ path: `${__dirname}/r-chart.png` }); await p.done()
}
