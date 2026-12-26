module.exports = async ({ open }) => {
 const W = (ms) => new Promise((r) => setTimeout(r, ms))
 for (const id of ['doc', 'band']) { const p = await open('turn', { width: 900, height: 700 }); await W(800)
  p.on('console', (m) => console.log(m.text())); await p.evaluate(() => { const o = CanvasRenderingContext2D; window.src = []; const s = WebGL2RenderingContext.prototype.shaderSource; WebGL2RenderingContext.prototype.shaderSource = function (a, b) { window.src.push(b.length); return s.call(this, a, b) }; const s1 = WebGLRenderingContext.prototype.shaderSource; WebGLRenderingContext.prototype.shaderSource = function (a, b) { window.src.push('gl1 ' + b.length); return s1.call(this, a, b) } })
  await p.locator('#' + id).click(); for (let i = 0; i < 4; i++) { await W(350); await p.screenshot({ path: __dirname + `/t-${id}-${i}.png` }).catch(() => 0) } await W(2500)
  console.log(id, JSON.stringify(await p.evaluate(() => [Math.round(window.t1 - window.t0), String(window.r), window.src, document.querySelector('p').innerText]))); await p.context().close() } }
