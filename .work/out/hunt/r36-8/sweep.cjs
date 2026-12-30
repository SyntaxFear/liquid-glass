// Every demo: whose words move when the section is centred / right-aligned?
const fs = require('fs')
module.exports = async ({ open }) => {
  const all = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)).filter((f) => !/toast|dialog|sheet|sweep|confetti|gather/.test(f))
  const [a, b] = (process.env.PART || '0/1').split('/').map(Number), mine = all.filter((_, i) => i % b === a)
  for (let i = 0; i < mine.length; i += 8) {
    const p = await open(mine.slice(i, i + 8).join(','), { nogl: true, reduced: true, width: 900, height: 900 }).catch((e) => (console.log('skip', mine.slice(i, i + 8).join(), e.message.slice(0, 80)), null)); if (!p) continue
    const out = await p.evaluate(async () => {
      const read = (s) => { const w = document.createTreeWalker(s, 4), o = []; for (let n; (n = w.nextNode()); ) { if (!n.data.trim() || n.parentElement.closest('style,script,.sr-only,svg')) continue; const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (r.width > 1) o.push([n, r.left]) } return o }
      const res = []
      for (const s of document.querySelectorAll('[data-stage]')) { const x = read(s); s.style.textAlign = 'right'; const m = []; for (const [n, l] of x) { const g = document.createRange(); g.selectNodeContents(n); const d = g.getBoundingClientRect().left - l; if (Math.abs(d) > 6 && n.parentElement.closest('[data-stage]') === s) m.push(n.data.trim().slice(0, 24) + ' ' + Math.round(d)) } s.style.textAlign = ''; if (m.length) res.push(s.dataset.stage + ': ' + m.slice(0, 5).join(' | ') + (m.length > 5 ? ' +' + (m.length - 5) : '')) }
      return res
    }); if (out.length) console.log(out.join('\n')); await p.context().close()
  }
}
