const lint=require('./lint.js'), D=__dirname+'/pics/'
module.exports=async({open,ok})=>{
 const say=async(p,n,o)=>{const l=await lint(p,o);if(l.length)console.log('LINT',n,l.join(' | '))}
 { const p=await open('glass-shopping-cart-basic',{theme:'dark',height:800})
  await p.screenshot({path:D+'c1.png'}); await say(p,'basic')
  await p.locator('[aria-label*="ncrease"],button:has-text("+")').first().click().catch(()=>{}); await p.waitForTimeout(200); await p.screenshot({path:D+'c2.png'})
  console.log(await p.locator('button').evaluateAll(b=>b.map(x=>x.getAttribute('aria-label')||x.textContent)))
  // keyboard only
  await p.mouse.click(5,5); const seq=[]; for(let i=0;i<9;i++){await p.keyboard.press('Tab'); seq.push(await p.evaluate(()=>{const e=document.activeElement;return (e.getAttribute('aria-label')||e.getAttribute('role')||'')+':'+e.tagName+(e.value??'')}))} console.log(seq.join(' > '))
  await p.close() }
 { const p=await open('glass-shopping-cart-basic',{theme:'light',height:800})
  await p.keyboard.press('Tab'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(900)
  console.log('after 2 up', (await p.locator('[role=region]').innerText()).replace(/\s+/g,' ').slice(0,400), await p.locator('[role=status]').allInnerTexts())
  await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); await p.screenshot({path:D+'c3.png'})
  console.log('focus', await p.evaluate(()=>document.activeElement.outerHTML.slice(0,200)))
  await p.keyboard.press('Enter'); await p.waitForTimeout(700); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); await p.screenshot({path:D+'c4.png'})
  console.log('focus', await p.evaluate(()=>document.activeElement.textContent.slice(0,200))); await p.close() }
 { const p=await open('glass-shopping-cart-basic',{phone:true,theme:'dark'}); const co=p.getByRole('button',{name:'Check out'}); await co.scrollIntoViewIfNeeded(); await co.tap(); await p.waitForTimeout(500); await p.screenshot({path:D+'c5.png'}); await p.waitForTimeout(1500); console.log('co',await p.locator('[role=region]').innerText().then(t=>t.slice(-40))); await say(p,'phone'); await p.close() }
 { const p=await open('glass-shopping-cart-code',{phone:true,theme:'light'}); const f=p.getByLabel('Code'); await f.tap(); await f.fill('nope'); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await p.screenshot({path:D+'c6.png'}); await f.fill('hello'); await p.getByRole('button',{name:'Apply'}).tap(); await p.waitForTimeout(1200); await p.screenshot({path:D+'c7.png'}); await say(p,'code'); await p.close() }
 { const p=await open('glass-shopping-cart-sheet',{phone:true,theme:'dark'}); await p.getByRole('button',{name:'Cart'}).tap(); await p.waitForTimeout(1500); await p.screenshot({path:D+'c8.png'}); await say(p,'sheet');
   const bins=p.locator('[data-glass-item-more]'); await bins.first().tap(); await p.waitForTimeout(900); await bins.first().tap(); await p.waitForTimeout(1200); await p.screenshot({path:D+'c9.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(900); console.log('closed',await p.locator('[role=dialog]').count()); await p.close() }
 { const p=await open('glass-shopping-cart-summary',{theme:'dark'}); await p.screenshot({path:D+'c10.png'}); await say(p,'sum'); await p.close() }
}
