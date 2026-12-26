module.exports = async ({ open }) => { await require('./c.cjs')({ open }); process.env.WHAT = 'reel'; await require('./b.cjs')({ open })
  for (let n = 0; n < 2; n++) { const p = await open('Cal', { at: 'month', touch: true, nogl: true, width: 1100, height: 800 }); const b = await p.getByText('Kick-off').first().boundingBox(), x = b.x + b.width / 2, y = b.y + b.height / 2; for (const d of [0, 60, 60]) { await p.touchscreen.tap(x, y + d); await p.waitForTimeout(800) } console.log('month touch', await p.evaluate(() => JSON.stringify(window.ev.at(-1)))); await p.context().close() }
}
