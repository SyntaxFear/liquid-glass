module.exports = async ({ open, settle }) => { for (const theme of (process.env.THEMES || 'light dark').split(' ')) for (const k of process.env.K.split(' ')) {
    const p = await open(`parts/One&k=${k}`, { theme, width: 520, height: k === 'thread' || k === 'playlist' ? 640 : 440, quiet: true, wait: 900 })
    if (k === 'quick') await p.locator('button').nth(0).click(); else if (['apps', 'month'].includes(k)) await p.locator('#root button').first().click(); else if (k === 'thread') await p.getByRole('button', { name: /Reply/ }).first().click()
    await settle(p, 1300); await p.screenshot({ path: `${__dirname}/g-${theme}-${k}.png` }); await p.done() } }
