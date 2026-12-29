// Drags by mouse and by finger on parts inside frames that are dragged themselves.
const only = process.env.ONLY.split(',')
module.exports = async ({ open, ok, settle }) => {
  for (const part of only) for (const frame of ['Carousel', 'Drawer', 'Sheet', 'Sortable', 'Area']) for (const touch of [false, true]) {
    const k = `${part} in ${frame}${touch ? ', finger' : ', mouse'}: `
    const p = await open('drag/Scene', { in: `Page&part=${part}&frame=${frame}`, nogl: true, wait: 500, width: touch ? 390 : 1000, height: 800, touch, timeout: 5000 })
    if (/Sheet|Drawer/.test(frame)) { await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 900) }
    const el = p.locator({ 'duration-picker': '[data-wheel]', heatmap: '[aria-label="Guests"]', 'sankey-chart': '[aria-label="Money"]', 'browser-tabs': '[role=tab]', 'hold-button': '[data-part] button', 'pdf-viewer': '[role=region][aria-label="The guide"]', 'masked-input': '[data-part] input' }[part]).first()
    await el.scrollIntoViewIfNeeded(); await settle(p, 300); const b = await el.boundingBox()
    const sc = () => p.evaluate(() => { const c = document.querySelector('[data-part]').getBoundingClientRect(); return [Math.round(c.x), Math.round(c.y)] })
    const s0 = await sc(); const cdp = touch && (await p.context().newCDPSession(p))
    for (const [dx, dy, name] of [[0, -70, 'up'], [-110, 0, 'left']]) {
      const x = b.x + b.width / 2, y = b.y + b.height / 2
      if (touch) { const t = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', x, y); for (let i = 1; i <= 10; i++) { await t('touchMove', x + (dx * i) / 10, y + (dy * i) / 10); await settle(p, 16) } await t('touchEnd') }
      else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y + dy, { steps: 10 }); await p.mouse.up() }
      await settle(p, 1100); const s = await sc(); console.log('  ', k + name, 'moved by', s[0] - s0[0], s[1] - s0[1], JSON.stringify(await p.evaluate(() => { const l = window.log ?? []; window.log = []; return l })).slice(0, 160))
      if (s[0] !== s0[0]) break
    }
    await p.done()
  }
}
