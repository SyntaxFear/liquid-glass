// every plain button of each demo in a form is pressed: the form is not sent
module.exports = async ({ open, ok }) => {
  for (const d of process.env.L.split(',')) {
    const p = await open(`demos/Form/${d}`, { nogl: true, width: 390, height: 1200, wait: 300 })
    const n = await p.evaluate(async () => { const f = document.querySelector('form'); let n = 0; const who = []; for (const b of [...f.querySelectorAll('button')]) { if (b.type === 'submit' && b.textContent.includes('Send')) continue; if (!b.isConnected || b.disabled) continue; const was = window.sent; b.click(); n++; await new Promise((r) => setTimeout(r, 30)); if (window.sent > was) who.push(b.textContent + '|' + b.type) } return n + ' ' + who.join(',') + ' sent ' + window.sent })
    ok(`${d} not sent`, / 0$/.test(n), n); console.log(d, n); await p.done()
  }
}
