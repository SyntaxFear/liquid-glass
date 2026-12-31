const S = JSON.stringify
module.exports = async ({ open, ok, settle }) => { for (const nogl of [true, false]) { const p = await open('mapfly/View', { nogl })
  for (const slow of [1, 4]) { const c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: slow })
  for (const [lat, lng, zoom] of [[48.2, 16.37, 11], [41.7, 44.8, 13], [40.7, -74, 12], [41.7, 44.8, 13]]) { await p.evaluate(([lat, lng, zoom]) => window.map.current.goTo({ lat, lng, zoom }), [lat, lng, zoom]); let v, was; for (let i = 0; i < 30; i++) { await settle(p, 500); v = await p.evaluate(() => window.view); if (S(v) === was) break; was = S(v) }
    ok(`glass ${!nogl}, CPU ${slow}x: goTo comes to ${lat},${lng}`, Math.abs(v.lat - lat) < 0.01 && Math.abs(v.lng - lng) < 0.01 && v.zoom === zoom, S(v)) } } await p.done() } }
