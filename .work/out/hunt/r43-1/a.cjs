module.exports = async ({ open, ok, settle }) => {
  const N = { nogl: true }, L = (p) => p.evaluate(() => (window.log ?? []).splice(0).join(' '))
  const O = process.env.ONLY ?? '123'; let p
  if (O.includes('1')) {  p = await open('a/Sankey', N)
  const S = p.getByRole('slider'); const t = async (x) => { await p.evaluate((x) => window.set(eval('(' + x + ')')), x); await settle(p, 500) }
  const n0 = await p.evaluate(() => window.n); await settle(p, 800); ok('inline format: no loop', (await p.evaluate(() => window.n)) === n0)
  await S.focus(); for (const k of ['Home', 'ArrowRight', 'ArrowRight', 'End', 'Escape']) { await p.keyboard.press(k); await settle(p, 80); console.log(k, await S.getAttribute('aria-valuetext'), await L(p)) }
  for (const x of ["{active:'Budget'}", '{active:1}', '{active:99}', "{active:'Food',nodes:[{id:'Food',label:'Eating out',tone:'red'}]}", '{active:null}', "{active:undefined,defaultActive:'Rent'}", "{height:100}", "{height:600}", "{locale:'de',format:{style:'currency',currency:'EUR'}}", "{amounts:false}", "{amounts:true,color:'#123456'}", "{tone:'teal',color:undefined}", "{data:[{from:'a',to:'b',value:null}]}", "{empty:'Nada'}", "{data:[]}", "{data:[{from:'x',to:'y',value:5}]}", "{className:'w-60'}"]) { await t(x); console.log(x, await p.evaluate(() => { const k = document.querySelector('#k'), s = k.querySelector('svg'); return [Math.round(k.offsetWidth), Math.round(k.offsetHeight), k.innerText.replace(/\s+/g, ' ').slice(0, 260), s && getComputedStyle(s.querySelector('rect')??s).fill, k.querySelector('[role=slider]')?.getAttribute('aria-valuetext')].join(' | ') }), await L(p)) }
  await p.done()
  }
  if (O.includes('2')) {  p = await open('a/Seat', N); const T = async (x) => { await p.evaluate((x) => window.set(eval('(' + x + ')')), x); await settle(p, 300) }
  const st = () => p.evaluate(() => { const g = document.querySelector('form [role=group]'); return g.outerHTML.split('>')[0] + ' ON ' + [...g.querySelectorAll('[aria-checked=true]')].map((x) => x.dataset.seat) })
  console.log(await st()); await p.getByText('Your seats').click(); console.log('label', await st(), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)), await L(p))
  ok('named', await p.getByRole('group', { name: 'Your seats' }).count() === 1); const s = (n) => p.locator(`form [data-seat=${n}]`)
  await s('A1').click(); await s('A2').click(); console.log(await L(p), await p.getByRole('status').first().textContent()); await p.getByText('Send').click(); console.log(await L(p)); await p.getByText('Reset').click(); await p.getByText('Send').click(); console.log('reset', await L(p))
  await T("{own:{taken:['A3','B1']}}"); console.log('gone', await L(p), await p.getByRole('status').first().textContent())
  await T('{own:{max:1}}'); await s('A1').click(); await s('A2').click(); console.log('max1', await L(p)); await T('{own:{max:0}}'); await s('A2').click(); await s('A1').click(); console.log('max0', await L(p))
  await T('{field:{disabled:true}}'); console.log('off', await st(), await s('A1').isDisabled()); await p.getByText('Send').click(); console.log(await L(p))
  await T("{field:{},own:{value:['A4','Z9'],name:'seats',stage:'Leinwand',freeLabel:'Frei',takenLabel:'Weg',pickedLabel:'Dein',size:'lg',className:'w-60'}}"); await p.getByText('Send').click(); console.log(await st(), await p.locator('form [role=group]').innerText(), await L(p), await s('A3').getAttribute('aria-label')); await p.done()
  }
  if (O.includes('3'))   for (const [s, w, h] of (process.env.P ? JSON.parse(process.env.P) : [['Demos', 1280, 1000], ['Demos', 390, 1000], ['Demos2', 1280, 1500], ['Demos2', 390, 1500], ['SankeyUse', 800, 1150], ['SankeyUse', 390, 1150]])) { p = await open('a/' + s, { width: w, height: h, theme: w < 500 ? 'dark' : 'light', wait: 3500 }); ok('width ' + s + w, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: `${__dirname}/p-${s}-${w}.png` }); await p.done() }
}
