module.exports = async ({ open, ok, settle }) => {
  const seq = (process.env.SEQ ?? 'flip-card,activity-feed,viewer-360,code-editor,control-center').split(',')
  let blanks = 0; const K = +(process.env.K ?? 6)
  for (let k = 0; k < K; k++) {
    const p = await open('cc/SheetBottom', { nogl: !process.env.GL, width: 390, height: 700, touch: true, wait: 500 })
    for (const n of seq) {
      await p.evaluate((n) => window.pick(n), n); await settle(p, 800); let b = await p.screenshot()
      if (n === seq.at(-1)) { const blank = b.length < 20000; blanks += blank; console.log(k, b.length)
        if (blank && process.env.DUMP) { const m = await p.evaluate(() => { const out = []; for (let e = document.querySelector('[data-part] button'); e; e = e.parentElement) { const s = getComputedStyle(e), r = e.getBoundingClientRect(); out.push([e.tagName, e.id, e.dataset.slot ?? '', Object.keys(e.dataset).join('/'), 'r', Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height), 'op', s.opacity, s.visibility, 'cp', s.clipPath, 'mask', s.maskImage.slice(0, 80), 'tf', s.transform, 'ov', s.overflow, 'st', e.scrollTop, 'cv', s.contentVisibility, s.contain, 'wc', s.willChange, 'pos', s.position, s.filter, 'an', e.getAnimations().map((a) => a.playState).join('/')].join(' ')) } return out.join('\n') }); console.log(m)
          const again = async (label, fn) => { await p.evaluate(fn); await settle(p, 300); console.log(label, (await p.screenshot()).length) }
          await again('nothing', () => {}); await again('repaint text', () => { document.querySelector('[data-part]').style.outline = '1px solid red' }); await again('layer', () => { document.querySelector('[data-part]').style.transform = 'translateZ(0)' }); await again('layout', () => { document.querySelector('[data-part]').style.width = '320px' }); await again('scroll', () => { let e = document.querySelector('[data-part]').parentElement; e.style.maskImage = 'none' }); await p.screenshot({ path: '/tmp/r32-3/blank.png' }) } }
      if (n !== seq.at(-1)) { await p.evaluate(() => window.pick(null)); await settle(p, 450) } }
    await p.done()
  }
  console.log('blank', blanks, 'of', K)
}
