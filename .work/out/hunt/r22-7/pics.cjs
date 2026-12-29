module.exports = async ({ open, ok }) => {
  for (const id of process.env.IDS.split(' ')) for (const [n, o] of [['l', {}], ['d', { theme: 'dark' }], ['p', { phone: true, theme: 'dark' }]]) { const p = await open(id, o); await p.waitForTimeout(700); await p.screenshot({ path: `/home/user/liquid-glass/.work/out/hunt/r22-7/pic-${id}-${n}.png` }); await p.close?.() }
}
