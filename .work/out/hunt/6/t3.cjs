const S = (n) => __dirname + '/v-' + n + '.png'
module.exports = async ({ open }) => {
  const col = (p, s) => p.evaluate((s) => [...document.querySelectorAll(s)].slice(0, 2).map((e) => (e.ariaLabel || e.textContent).trim().slice(0, 14) + ' ' + getComputedStyle(e).color).join(' | '), s)
  const jobs = { 
    tabbar: async () => { const p = await open('glass-tab-bar-basic', { theme: 'light', height: 420 }); await p.addStyleTag({ content: '[data-stage],[data-stage] *:not([data-slot]):not([data-slot] *){background-color:#2a1650!important}' }); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(1500); console.log('tone', await p.evaluate(() => [...document.querySelectorAll('[data-glass-tone]')].map((e) => e.dataset.slot + e.dataset.glassTone).join())); await p.screenshot({ path: S('tabbar') }); await p.context().close() },
    dark: async () => { const n = { theme: 'dark', nogl: true, reduced: true }
      let p = await open('glass-otp-input-basic', n); await p.evaluate(() => document.querySelector('input').setAttribute('aria-invalid', 'true')); await p.locator('input').first().pressSequentially('12').catch(() => {}); await p.evaluate(() => { document.querySelector('input').setAttribute('aria-invalid', 'true') }); await p.waitForTimeout(300); console.log('otp', await p.evaluate(() => [...new Set([...document.querySelectorAll('[data-stage] *')].map((e) => getComputedStyle(e).color))].join(' | '))); await p.context().close()
      for (const d of ['action-bar-basic', 'toolbar-fold', 'toolbar-vertical']) { p = await open('glass-' + d, n); console.log(d, await p.evaluate(() => [...document.querySelectorAll('button')].map((e) => [(e.ariaLabel || e.textContent).slice(0, 12), getComputedStyle(e).color]).filter((x) => /25|2[0-9]\.|22\./.test(x[1].split(' ')[2] || '') && !/ 0 /.test(x[1])).join(' | '))); await p.context().close() }
      p = await open('glass-calendar-basic', n); console.log('cal today', await col(p, '[data-today]')); await p.context().close()
      p = await open('glass-event-calendar-basic', n); console.log('ev today', await p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.children.length < 2 && /^14$/.test(e.textContent.trim())).map((e) => getComputedStyle(e).color).join('|'))); await p.context().close()
      p = await open('glass-message-basic', n); await p.screenshot({ path: S('message') }); await p.context().close() },
  }
  for (const k in jobs) try { await jobs[k]() } catch (e) { console.log(k, e.message.slice(0, 200)) }
}
