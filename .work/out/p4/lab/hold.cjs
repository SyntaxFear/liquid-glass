module.exports=async(o)=>{const {p,st,host,btn}=await require('./common.cjs')(o)
 for(const h of (process.env.H||'popover,hover,calendar,nav,sheetpop').split(','))for(const i of (process.env.I||'dialog,alert,sheet,command,lightbox,tour,window').split(',')){try{
  await host(h,i);await btn('Edit').click();await p.waitForTimeout(700);let o=await st()
  await p.mouse.move(500,700,{steps:6});await p.waitForTimeout(700);o+=' | moved '+await st()
  if(['dialog','sheet','window','alert'].includes(i)&&/in=1/.test(o.split('|')[1])){
    if(i==='sheet'||i==='window'){await p.locator('[aria-label=field]').click();await p.keyboard.type('ab');o+=' | typed '+await st()}
    await p.evaluate(()=>window.dispatchEvent(new FocusEvent('blur')));await p.waitForTimeout(400);o+=' | window left '+await st()
    if(i!=='window'){await p.keyboard.press('Escape');await p.waitForTimeout(600);o+=' | Esc '+await st();await p.keyboard.press('Escape');await p.waitForTimeout(600);o+=' | Esc '+await st()}
  }
  console.log(h,'>',i,o)}catch(e){console.log(h,i,'FAILED',e.message.slice(0,160).replace(/\n/g,' '))}}
}
