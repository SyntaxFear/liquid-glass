// what every picture is: shots(ctx, file, scenes, sizes)
module.exports = async ({ open, ok, settle }, file, scenes, sizes = [[1280, 900, 'light'], [768, 900, 'dark'], [390, 844, 'light', true], [390, 844, 'dark', true]]) => {
  for (const s of scenes) for (const [w, h, theme, touch] of sizes) { const p = await open(`${file}/${s}`, { width: w, height: h, theme, touch, wait: 2600 }); const o = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok(`${s} ${w} ${theme}: no wider than the page`, o[0] <= o[1], o); await p.screenshot({ path: `${__dirname}/p-${s}-${w}-${theme}.png` }); await p.done() }
}
