const W = () => { const e = document.activeElement; if (!e || e === document.body) return 'BODY'; return (e.id || e.closest('#z,#oo,#dlg,#sheet')?.id || 'P') + ':' + (e.getAttribute('role') || e.tagName.toLowerCase()) + ':' + (e.getAttribute('aria-label') || e.innerText || '').replace(/\s+/g, ' ').slice(0, 20) }
const L = () => [!!document.querySelector('#sheet'), !!document.querySelector('#dlg'), [...document.querySelectorAll('[popover],[role=dialog],[role=alertdialog]')].filter((e) => !['sheet', 'dlg'].includes(e.id) && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().height > 8 && !e.closest('[data-slot=tooltip-content]')).map((e) => e.id || e.dataset.slot || e.getAttribute('aria-label') || e.innerText.slice(0, 12)).join('+')].join()
module.exports = async ({ open }) => {
  const p = await open('Open', { nogl: true, width: 1000, height: 900, reduced: process.env.RED === '1' }); const w = (ms) => p.waitForTimeout(ms), key = async (k, ms = 60) => { await p.keyboard.press(k); await w(ms) }
  const F = process.env.F?.split(',') ?? await p.evaluate(() => window.F), T = process.env.T?.split(',') ?? await p.evaluate(() => window.T)
  for (const f of F) for (const t of T) try { p.errs.length = 0
    await p.evaluate((x) => { show(null); show(x) }, [f, t]); await w(100); await p.focus('#t1'); await key('Enter', 600); await p.focus('#t2'); await key('Enter', 650)
    await p.focus('#before'); await key('Tab', 50); if (f === 'Split') { await key('ArrowRight', 60) }
    const o = await p.evaluate(W), lay = await p.evaluate(L)
    if (f === 'Context') await key('Shift+F10', 550); else if (f === 'Combobox') { await p.keyboard.type('New'); await w(400) } else await key(f === 'Select' ? 'ArrowDown' : 'Enter', f === 'Button' ? 750 : 550)
    if (f === 'Sub') { await key('ArrowRight', 500); await key('Enter', 800) } else if (f === 'Select') { await key('ArrowDown', 80); await key('Enter', 800) } else if (f === 'Popover') { if (!/New/.test(await p.evaluate(W))) await key('Tab', 60); await key('Enter', 800) } else if (f === 'Popconfirm') { if (!/New/.test(await p.evaluate(W))) await key('Tab', 60); await key('Enter', 900) } else if (f !== 'Button') await key('Enter', 800)
    const a = await p.evaluate(W), la = await p.evaluate(L); await key('Escape', 800); const b = await p.evaluate(W), lb = await p.evaluate(L)
    let c = b, lc = lb; if (f === 'Popover' && lb !== lay) { await key('Escape', 700); c = await p.evaluate(W); lc = await p.evaluate(L) }
    const good = la !== lay && lc === lay && c === o; await key('Escape', 700); const d = await p.evaluate(W), ld = await p.evaluate(L); const g2 = /^true,false/.test(ld) && /^t2/.test(d)
    console.log(good && g2 ? 'ok   ' : 'CHECK', f, t, `| ${o} -> ${a} [${la}] esc ${b} [${lb}]${f === 'Popover' ? ` esc ${c} [${lc}]` : ''} | esc ${d} [${ld}]`, p.errs.join('##').slice(0, 300))
  } catch (e) { console.log('THREW', f, t, e.message.slice(0, 150)) }
}
