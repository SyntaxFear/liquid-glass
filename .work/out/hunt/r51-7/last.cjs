const D = __dirname.replace(/\/t\/.*/, '')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('work/App', { nogl: true, width: 1280, height: 800 }); let n0 = 0
  const pic = () => p.screenshot({ path: `${D}/z${++n0}.png` })
  const foc = () => p.evaluate(() => { const a = document.activeElement; return (a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40)} ${a.getAttribute('aria-valuetext') ?? a.value ?? ''}`) + ` w${document.documentElement.scrollWidth}` })
  const L = () => p.evaluate(() => (window.L ?? []).splice(0).join('|'))
  const step = async (n, f, ms = 800) => { try { await f() } catch (e) { ok(n, false, e.message.slice(0, 400)); await pic(); throw e } await settle(p, ms); await pic(); console.log(`z${n0}`, n, '=>', await foc(), '|', await L()) }
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 90) } }
  await step('read, fold', async () => { await p.getByRole('slider', { name: 'Where it goes' }).focus(); await k('End'); await p.getByRole('button', { name: 'Toggle sidebar' }).first().click() })
  await step('narrow', () => p.setViewportSize({ width: 390, height: 760 }), 1000); await step('wide', () => p.setViewportSize({ width: 1280, height: 800 }), 1000)
  await step('settings', async () => { await p.getByRole('button', { name: 'Settings' }).click(); await settle(p, 600); await k('Control+a', 'Backspace'); await p.evaluate(() => { const d = new DataTransfer(); d.setData('text/plain', ' 12.3456789 '); document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })) }); await p.keyboard.insertText('12 3456789') })
  await step('undo redo', () => k('Control+z', 'Control+y'))
  await step('dark, narrow in the middle', async () => { await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await p.setViewportSize({ width: 320, height: 640 }) }, 1200)
  await step('home end', async () => { await p.getByRole('listbox').first().focus(); await k('End', 'Home', 'PageDown') }, 1200)
  await step('save', () => p.getByRole('button', { name: 'Save' }).click(), 1400)
  await step('guide', async () => { await p.setViewportSize({ width: 1280, height: 800 }); await settle(p, 500); await p.getByRole('button', { name: 'Guide' }).click() }, 1500)
  await step('chapter 5, narrow', async () => { await p.getByRole('option', { name: 'Boats and prices' }).click(); await settle(p, 1200); await p.setViewportSize({ width: 700, height: 390 }) }, 1200)
  await step('whole page', async () => { await p.setViewportSize({ width: 1280, height: 800 }); await settle(p, 800); await p.getByRole('region', { name: 'The guide' }).first().focus(); await k('+', '+', '0') }, 1200)
  await step('papers, look at 2, narrow', async () => { await p.getByRole('button', { name: 'Papers' }).click(); await p.getByRole('button', { name: /Boiler/ }).click(); await settle(p, 700); await p.setViewportSize({ width: 760, height: 390 }) })
  await step('share in dark after sending fails', async () => { await k('Escape'); await settle(p, 500); await p.setViewportSize({ width: 390, height: 760 }); await settle(p, 500); await p.getByRole('button', { name: 'Money' }).first().click(); await settle(p, 500); await p.getByRole('button', { name: 'Send in' }).click(); await settle(p, 1400); await p.getByRole('button', { name: 'Try again' }).click() }, 1500)
  await p.done()
}
