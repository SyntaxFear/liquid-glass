// Every WebGL context of the page, weakly held, so that a test can count or lose them.
window.gls = []
{
  const get = HTMLCanvasElement.prototype.getContext, seen = new WeakSet()
  HTMLCanvasElement.prototype.getContext = function (type, ...a) {
    const g = get.call(this, type, ...a)
    if (g && /webgl/.test(type) && !seen.has(g)) { seen.add(g); gls.push(new WeakRef(g)) }
    return g
  }
}
