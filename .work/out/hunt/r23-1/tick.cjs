module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log('  ', n, JSON.stringify(v))
  for (const s of ['Country','Keyboard','Month','Pad','Radar','Org','Control','Theme','Flip','Coupon','Share','Scroll','Json','Magnify']) {
    const p = await open('tick/' + s, { nogl: true })
    const r = await p.evaluate(async () => { const seen = {}; const m = new MutationObserver((l) => { for (const r of l) { const k = r.type === 'childList' ? 'nodes ' + (r.target.className?.baseVal ?? r.target.className ?? r.target.nodeName).toString().slice(0, 50) : r.type + ' ' + r.attributeName + ' ' + r.target.nodeName; seen[k] = (seen[k] ?? 0) + 1 } }); m.observe(document.getElementById('it'), { subtree: true, childList: true, attributes: true, characterData: true }); await new Promise((r) => setTimeout(r, 1500)); m.disconnect(); return { seen, anim: document.getAnimations().length, ref: window.ref?.length } })
    say(s, r); await p.done()
  }
}
