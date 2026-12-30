module.exports = async ({ open, settle }) => {
  for (const n of ['Styled','Plain']) { const p = await open('s/'+n, { nogl: true, width: 1150, height: 1300, wait: 1500 }); await p.screenshot({ path: __dirname+`/${n}.png` }); await p.done() }
  const p = await open('s/Hot', { nogl: true, width: 600, height: 760 }); await p.getByRole('button',{name:'Sail'}).click(); await settle(p,900); await p.screenshot({ path: __dirname+'/Hot.png' }); await p.keyboard.press('Escape'); await settle(p,400); await p.getByRole('button',{name:/Language/}).click(); await settle(p,900); await p.screenshot({ path: __dirname+'/Hot2.png' }); await p.done()
}
