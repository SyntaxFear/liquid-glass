const O=__dirname+'/'
module.exports = async ({ open, browser }) => {
  const L=require('./mylib.cjs'); await L.montage(browser,O+'sheet-dt.png',3,560,['ask1','ask2','ask3','ask4','stack'].map(n=>[n,O+n+'.png']))
  const p = await open('glass-data-table-ask', { height: 640, nogl:true }); 
  await p.locator('tbody [role=checkbox], tbody input[type=checkbox]').nth(0).focus(); await p.keyboard.press('Space'); await p.waitForTimeout(500)
  await p.getByRole('button', { name: 'Delete' }).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700)
  await p.keyboard.press('Tab'); await p.keyboard.press('Enter')
  for (const t of [50,400,900]) { await p.waitForTimeout(t); console.log(t, await p.evaluate(() => { const a=document.activeElement; return a.tagName+' '+(a.getAttribute('aria-label')||a.textContent)+' connected '+a.isConnected+' '+(a.closest('[data-slot]')?.dataset.slot) })) }
  console.log(await p.locator('[role=dialog],[role=alertdialog]').count())
}
