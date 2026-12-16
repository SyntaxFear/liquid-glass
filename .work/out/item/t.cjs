module.exports = async ({ open }) => {
  for (const w of [320, 340, 360, 390]) { const p = await open('glass-item-basic', { width: w, height: 760 }); await p.waitForTimeout(1200)
    console.log(w, JSON.stringify(await p.evaluate(() => [[...document.querySelectorAll('[data-glass-item-more]')].map((b) => { const r = b.closest('li') || b.parentElement; const t = r.querySelector('a,button'); return [Math.round(r.getBoundingClientRect().height), Math.round(b.getBoundingClientRect().top - r.getBoundingClientRect().top), Math.round(t.parentElement.getBoundingClientRect().width)] }), document.documentElement.scrollWidth])))
    if (w === 320) await p.screenshot({ path: `/home/user/liquid-glass/.work/out/item/320.png` }); await p.close() }
}
