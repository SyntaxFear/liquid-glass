const fs = require('fs')
const ids = fs.readdirSync('/home/claude/liquid-glass/src/docs/demos').map((f) => f.replace('.tsx', '')).filter((f) => /^glass-(sidebar|tab-bar|tabs|breadcrumb|table-of-contents|pagination|stepper|command|search|form|field|input)-(?!text)/.test(f))
module.exports = async ({ open, ok }) => {
  const mode = process.env.MODE
  for (const d of ids.slice(+process.env.A, +process.env.B)) {
    const p = await open(d, mode === 'light' ? { width: 760, height: 620 } : { theme: 'dark', phone: true, deviceScaleFactor: 1, height: 700 })
    await p.waitForTimeout(500); await p.screenshot({ path: `${__dirname}/${mode}-${d}.png` })
    ok(d, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.context().close()
  }
}
