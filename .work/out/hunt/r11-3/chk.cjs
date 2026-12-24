module.exports = async ({ open, ok }) => {
  let p = await open('Check', { nogl: true }); console.log(await p.textContent('#chk')); await p.context().close()
  const fs = require('fs')
  p = await open('Box', { nogl: true, at: 'plain||420|3', width: 1360, wait: 4000, theme: 'light' }); await p.screenshot({ path: 'plain.png', fullPage: true }); console.log(p.errs.length)
}
