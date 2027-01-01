module.exports = async (x) => { const { open, settle } = x, L = require('./lib.cjs')(x, 'probe'), { step } = L
  const p = await open('lib1/Library', { nogl: true, width: 1280, height: 800, wait: 900 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await p.getByText('Find', { exact: true }).click(); await b('Look inside').nth(1).click(); await settle(p, 2500); await b('Read more').first().click(); await settle(p, 900)
  await b('Say it').click({ timeout: 4000 }).catch(e => console.log(e.message.replace(/class="[^"]*"/g,'').slice(0, 2500).split('\n').join('\n')))
  await step(p, 'now'); await b('Say it').scrollIntoViewIfNeeded(); await step(p, 'into view'); await p.mouse.move(640,500); await p.mouse.wheel(0, 3000); await step(p, 'wheeled'); 
  console.log(await p.evaluate(() => { const e=[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Say it')); const r=e.getBoundingClientRect(); const out=[JSON.stringify(r)]; for (let n=e;n;n=n.parentElement){ const c=getComputedStyle(n); if(/auto|scroll/.test(c.overflowY)) out.push(n.dataset.slot+' '+n.scrollTop+'/'+n.scrollHeight+'/'+n.clientHeight) } const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); out.push(t?.outerHTML.slice(0,200)); return out.join('\n') }))
  L.sheet(3, 600); await p.done() }
