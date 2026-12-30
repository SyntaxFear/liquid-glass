// News that opened by itself while one writes: on to the next field, and it is still there
module.exports = async ({ open, ok, settle }) => {
  const p=await open('app/AtHome',{width:1200,height:900,nogl:true}); const has=()=>p.evaluate(()=>[...document.querySelectorAll('button')].some(b=>b.textContent==='Answer'&&b.checkVisibility({opacityProperty:true})))
  await p.getByRole('button',{name:'Add a card'}).click(); await settle(p,800); await p.getByLabel('Name on the card').fill('Nino'); await p.evaluate(()=>window.ring()); await settle(p,900); ok('open',await has()); await p.keyboard.type(' K'); ok('typing leaves it',await has())
  await p.keyboard.press('Tab'); await settle(p,800); if(!/card/i.test(await p.evaluate(()=>document.activeElement.getAttribute('aria-label')??''))) await p.keyboard.press('Tab'); await settle(p,800); ok('Tab to the card: the call is still open', await has()); console.log(await p.evaluate(()=>window.got.length+' '+document.activeElement.getAttribute('aria-label')))
  if(!(await has())) {await p.evaluate(()=>window.ring()); await settle(p,900)}
  await p.evaluate(()=>window.dispatchEvent(new Event('blur'))); await settle(p,700); ok('another window: still open', await has())
  await p.keyboard.press('Escape'); await settle(p,700); ok('Escape shuts it alone', !(await has()) && await p.getByLabel('Name on the card').isVisible())
  await p.keyboard.press('Escape'); await settle(p,700); await p.getByRole('button',{name:/adviser is calling/}).click(); await settle(p,600); ok('by hand open',await has()); await p.mouse.click(300,700); await settle(p,700); ok('press outside shuts', !(await has()))
  await p.getByRole('button',{name:/adviser is calling/}).focus(); await p.keyboard.press('Enter'); await settle(p,600); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await settle(p,600); console.log('by hand, tabbed out: open', await has())
  await p.done()
}
