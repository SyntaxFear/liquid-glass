module.exports = async ({ open }) => {
  for (const nogl of [true]) for (const f of ['signup', 'checkout']) {
    const p = await open('forms&f=' + f, { nogl, width: 700, height: 1000 })
    await p.locator('form input:visible').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1500)
    console.log(f, await p.evaluate(() => { const f = document.querySelector('[data-h][data-invalid]'); const e = f.lastElementChild; return f.outerHTML.slice(0, 200) + '\n...' + e.outerHTML.slice(0, 1800) + '\n' + [...f.children].map((c) => c.tagName + ' ' + c.getBoundingClientRect().height + ' ' + c.className.slice(0, 60)).join('\n') }))
    await p.screenshot({ path: __dirname + `/e-${f}.png` }); await p.close()
  }
  // narrow: where the date's parts end and where the button begins, by the field's width
  const p = await open('w', { nogl: true, width: 1000, height: 900 })
  console.log(await p.evaluate(() => { const out = []; const R = document.querySelector('[data-row="w-full-240"]')
    for (const k of ['date', 'datetime', 'range', 'time']) { const d = R.querySelector(`[data-k=${k}]`); for (const w of [160, 180, 200, 220, 240, 256, 272, 288, 304, 320]) { d.style.width = w + 'px'; const i = [...d.querySelectorAll('input[data-type]')].at(-1).parentElement.getBoundingClientRect(), b = [...d.querySelectorAll('button')].at(-1).getBoundingClientRect(); out.push(`${k} ${w}: parts end ${Math.round(i.right - b.left)} past the button's start`) } } return out.join('\n') }))
}
