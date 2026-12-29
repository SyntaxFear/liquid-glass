module.exports = async ({ open, ok, settle }) => {
  let i = 0
  for (const o of ['h=h-96', 'h=h-96&size=sm', 'h=h-96&none=1', 'h=']) { const p = await open('tl/List', { in: 'Page&' + o, nogl: true, width: 760, height: 760 }); await p.getByRole('textbox').first().click(); await p.keyboard.type('zz'); await settle(p, 500); await p.screenshot({ path: __dirname + `/tl-${i++}.png` })
    { const r = (await p.evaluate(() => { const l = document.querySelector('[data-transfer=from]'), a = [...document.querySelectorAll('button[aria-label=Add]')][0].getBoundingClientRect(), t = [...l.querySelectorAll('*')].filter((e) => /Nothing matches/.test(e.textContent) && !e.children.length)[0].getBoundingClientRect(), box = l.lastElementChild.getBoundingClientRect(); return { box: [box.top, box.bottom], text: [t.top, t.bottom], arrow: [a.top, a.bottom] } })); ok(o + ': the words lie in their list', r.text[1] <= r.box[1], JSON.stringify(r)) } await p.done() }
}
