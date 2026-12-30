// Step 1 with what opens: the lists of Cascader and Time Zone Picker, the pane of the charts.
const { RULES } = require('./a0.cjs')
const C = ['', 'text-center', 'text-right', 'tracking-widest', 'uppercase', 'leading-loose', 'text-3xl', 'whitespace-nowrap', 'scale-95', 'will-change-transform', 'cms', 'html18']
module.exports = async ({ open }) => { for (const S of process.env.ONLY.split(',')) { const p = await open(`open/${S}`, { nogl: !process.env.GL, width: 640, height: 480, quiet: true }), shots = []
  for (const c of C) { await p.evaluate(([c, rule]) => { mount(false); document.getElementById('root').className = rule ? '' : c; document.getElementById('hand')?.remove(); if (rule) { const s = document.createElement('style'); s.id = 'hand'; s.textContent = rule; document.head.prepend(s) } }, [c, RULES[c]])
    await p.waitForTimeout(60); await p.evaluate(() => mount(true)); await p.waitForTimeout(500)
    if (S === 'Cascader') await p.click('[data-cascader-field] button'); else if (S === 'TimeZone') { await p.click('input'); await p.keyboard.type('new') } else { const b = await p.locator('[data-place] [role=slider],[data-place] [tabindex="0"]').first().boundingBox(); await p.mouse.move(b.x + b.width * 0.4, b.y + b.height * 0.42); await p.mouse.move(b.x + b.width * 0.405, b.y + b.height * 0.4) }
    await p.waitForTimeout(700); shots.push([c || 'plain', await p.screenshot()]); await p.keyboard.press('Escape'); await p.waitForTimeout(200) ; await p.mouse.move(630, 470) }
  const s = await p.context().newPage(); await s.setViewportSize({ width: 1500, height: 900 })
  await s.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font:12px sans-serif">${shots.map(([n, b]) => `<div>${n}<img style="max-width:100%" src="data:image/png;base64,${b.toString('base64')}"></div>`).join('')}`)
  await s.screenshot({ path: `${process.env.DIR}/open-${S}.png`, fullPage: true }); await p.done() } }
