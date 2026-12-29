// In real glass: the card of a Map in a popover, over an opaque map, must show the map and not the page under the popover (a blue disc). FRAME, THEME, OUT=<name> keeps the picture.
const O=__dirname+'/pics/',cp=require('child_process'),fs=require('fs')
module.exports = async ({ open, ok }) => { const frame = process.env.FRAME ?? 'Popover', theme = process.env.THEME ?? 'light'; fs.mkdirSync(O, { recursive: true })
  const p = await open('mp/Scene', { in: `Page&part=map&frame=${frame}`, theme, width: 700, height: 720, timeout: 25000, wait: 1500 })
  if (frame !== 'Page') await p.getByRole('button', { name: 'Open' }).first().click(); await p.waitForTimeout(3000); await p.getByRole('button', { name: /Dry Bridge/ }).first().click(); await p.waitForTimeout(6000)
  const b = await p.getByRole('region', { name: 'Dry Bridge' }).boundingBox(), x = `${O}${process.env.OUT ?? 't-mp'}.png`; await p.screenshot({ path: x })
  const rgb = cp.execFileSync('convert', [x, '-crop', `1x1+${Math.round(b.x + b.width / 2)}+${Math.round(b.y + 8)}`, '-depth', '8', 'rgb:-']); ok(`${frame} ${theme}: the card shows the map, not the page under it`, rgb[2] - rgb[0] < 60, [...rgb].join()); if (!process.env.OUT) fs.unlinkSync(x); await p.done() }
