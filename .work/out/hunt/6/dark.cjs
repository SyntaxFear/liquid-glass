const c = require('./collect.js'), fs = require('fs')
const list = process.env.LIST.split(',')
module.exports = async ({ open }) => { const T = Date.now(), theme = process.env.THEME, bg = process.env.BG || (theme === 'light' ? '#2a1650' : '#f4ead2')
  const it = list.slice(); const one = async () => { for (let d; (d = it.shift());) { if (Date.now()-T > 80000) { console.log('SKIPPED', d); continue } const id = /^(checkbox|switch|range|radio|progress$)/.test(d) ? d : /-(\w+)!$/.test(d) ? 'glass-'+d.slice(0,-1) : 'glass-'+d+'-basic'
    try { const p = await open(id, { theme, width: 900, height: 700 }); await p.addStyleTag({ content: `[data-stage]{background:${bg}!important}` }); await p.evaluate(() => { window.dispatchEvent(new Event('resize')); document.scrollingElement.dispatchEvent(new Event('scroll', { bubbles: true })) }); await p.waitForTimeout(1800)
      const f = `${__dirname}/d-${theme}-${d.replace('!','')}.png`; await p.screenshot({ path: f }); console.log(d, await p.evaluate(() => JSON.stringify([...document.querySelectorAll('[data-glass-tone]')].slice(0,6).map((e) => (e.dataset.slot||Object.keys(e.dataset)[0])+':'+e.dataset.glassTone)))); await p.context().close() } catch (e) { console.log(d, e.message.slice(0,160)) } } }
  await Promise.all([one(), one()]) }
