process.env.BARS='1'
const D=__dirname+'/'
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
const F=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.textContent.slice(0,40))+' role='+e.getAttribute('role')+' type='+(e.type||'')})
module.exports=async({open,ok})=>{
  const o={theme:'dark',width:900,height:700,nogl:true}
  let p=await open('glass-attachment-states',o)
  await p.keyboard.press('Tab'); log('att tab1',await F(p)); 
  await p.keyboard.press('Enter'); await p.waitForTimeout(300); log('att retry tile focus after',await F(p)); await p.waitForTimeout(2600); log('att after done',await F(p))
  await p.keyboard.press('Tab'); log('tab2',await F(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(300); log('row retry focus',await F(p))
  await p.context().close()
  p=await open('glass-attachment-basic',o)
  await p.keyboard.press('Tab'); log('basic',await F(p)); for(let i=0;i<6;i++){await p.keyboard.press('ArrowRight'); log(' right',await F(p))}
  await p.keyboard.press('Delete'); await p.waitForTimeout(400); log('del',await F(p)); await p.keyboard.press('Delete'); await p.waitForTimeout(400); log('del',await F(p)); await p.keyboard.press('Delete'); await p.waitForTimeout(400); log('del all',await F(p))
  await p.context().close()
  p=await open('glass-file-upload-basic',o)
  await p.waitForTimeout(6500); await p.screenshot({path:D+'fu-fail.png'})
  for(let i=0;i<4;i++){await p.keyboard.press('Tab'); log('fu tab',await F(p))}
  await p.locator('button:has-text("Retry")').focus().catch(e=>log('no retry')); await p.keyboard.press('Enter'); await p.waitForTimeout(300); log('fu retry',await F(p)); 
  await p.keyboard.press('Delete'); await p.waitForTimeout(500); log('fu del',await F(p)); await p.keyboard.press('Delete'); await p.waitForTimeout(500); log('fu del',await F(p));await p.keyboard.press('Delete'); await p.waitForTimeout(600); log('fu del',await F(p))
  await p.screenshot({path:D+'fu-end.png'}); await p.context().close()
  p=await open('glass-message-basic',o)
  await p.keyboard.press('Tab'); await p.waitForTimeout(300); log('msg',await F(p)); await p.keyboard.press('Tab'); await p.waitForTimeout(400); log('msg',await F(p)); await p.screenshot({path:D+'msg-react0.png'})
  await p.keyboard.press('Enter'); await p.waitForTimeout(600); log('react open',await F(p)); await p.screenshot({path:D+'msg-react1.png'}); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); log('reacted',await F(p)); await p.screenshot({path:D+'msg-react2.png'})
  await p.keyboard.press('Tab'); await p.waitForTimeout(800); log(await F(p)); await p.screenshot({path:D+'msg-react3.png'})
  await p.context().close()
  p=await open('glass-message-status',o)
  await p.keyboard.press('Tab'); log('status',await F(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(400); log('status retry',await F(p)); await p.screenshot({path:D+'status1.png'}); await p.context().close()
  p=await open('glass-questionnaire-basic',o)
  await p.keyboard.press('Tab'); log('q',await F(p)); await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowDown'); log('q',await F(p)); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300); log('q other',await F(p)); await p.keyboard.type('My dog and I'); await p.screenshot({path:D+'q1.png'}); await p.keyboard.press('Enter'); await p.waitForTimeout(700); log('q2',await F(p)); await p.keyboard.press('1'); await p.keyboard.press('3'); await p.waitForTimeout(200); log(await F(p)); await p.screenshot({path:D+'q2.png'}); await p.keyboard.press('Enter'); await p.waitForTimeout(700); log('q3',await F(p)); await p.screenshot({path:D+'q3.png'});await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter'); await p.waitForTimeout(700); log('q4',await F(p)); await p.keyboard.type('nothing'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('second'); await p.screenshot({path:D+'q4.png'}); await p.keyboard.press('Enter'); await p.waitForTimeout(700); log('sum',await F(p)); await p.screenshot({path:D+'q5.png'})
  await p.context().close()
}
