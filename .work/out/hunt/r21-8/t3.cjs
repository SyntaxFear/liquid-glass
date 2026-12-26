module.exports = async ({ open }) => {
 const W = (ms = 700) => new Promise((r) => setTimeout(r, ms)), J = JSON.stringify
 const T = async (n, f) => { let p;  try { await f(async (...a) => ((p = await open(...a)).setDefaultTimeout(4000), p)) } catch (e) { console.log(n, 'ERR', e.message.slice(0, 300)) } finally { await p?.context().close().catch(() => 0) } }
 await T('acc', async (o) => { const p = await o('acc'), k = p.keyboard, v = () => p.locator('#v').innerText(); await W(1200)
  const b = p.locator('[data-slot*="accordion"] button, button'); console.log('acc buttons', J(await p.locator('button').evaluateAll((l) => l.map((x) => (x.getAttribute('aria-label') || x.innerText).slice(0, 20) + (x.disabled ? '!' : '') + x.getAttribute('aria-disabled')))))
  await p.locator('button').nth(3).focus(); await k.press('Escape'); await W(); console.log('esc locked:', await v()); await p.getByRole('button', { name: /next/i }).click(); await W(); console.log('next over disabled:', await v())
  await k.press('Escape'); await W(300); console.log('esc', await v()); await p.getByRole('button', { name: /close/i }).click({ timeout: 1500 }).catch((e) => console.log('close not pressable')); await W(); console.log('close', await v()) })
 await T('qr', async (o) => { const p = await o('qr'); console.log('qr', J(await p.locator('svg').evaluateAll((l) => l.map((x) => (x.getAttribute('aria-label') || '').slice(0, 20) + x.getAttribute('viewBox'))))) })
 await T('res', async (o) => { const p = await o('res'), s = () => p.locator('#list').evaluate((e) => Math.round(e.getBoundingClientRect().width)), out = [await s()]; for (const i of ['i', 'i', 'n', 'n', 'r']) { await p.locator('#' + i).click(); await W(450); out.push(i + (await s())) } console.log('res', J(out)) })
}
