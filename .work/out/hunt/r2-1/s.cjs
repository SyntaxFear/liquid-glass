const D=__dirname+'/'
module.exports = async ({ open }) => {
 // Search beside Command-like fields: type, escape, clear; Prompt; Editable
 let p=await open('glass-editable-text-save',{theme:'dark',width:640,height:520,nogl:true}); p.setDefaultTimeout(5000)
 console.log(await p.evaluate(()=>document.querySelector('[data-stage]').innerText)); 
 const b=p.locator('[data-stage] button').first(); await b.click(); await p.waitForTimeout(300); await p.keyboard.type('A very long name that goes on and on and does not stop anywhere near the end of the line so that it wraps'); await p.waitForTimeout(300); await p.screenshot({path:D+'s-ed1.png'}); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await p.screenshot({path:D+'s-ed2.png'}); await p.waitForTimeout(1800); await p.screenshot({path:D+'s-ed3.png'}); await p.context().close()
 for(const id of ['glass-prompt-input-basic','glass-prompt-input-lists','glass-prompt-input-draft']){ p=await open(id,{theme:'dark',width:640,height:620,nogl:true}); p.setDefaultTimeout(5000)
  const t=p.locator('textarea').first(); await t.click(); await p.keyboard.type('One line'); await p.keyboard.press('Shift+Enter'); await p.keyboard.type('Uluslararasilastirilamayanlardan '.repeat(20)); await p.waitForTimeout(500); await p.screenshot({path:D+`s-${id}-1.png`})
  await p.keyboard.press('Control+A'); await p.keyboard.type(id.includes('lists')?'/':'x'); await p.waitForTimeout(700); await p.screenshot({path:D+`s-${id}-2.png`}); await p.keyboard.press('Escape'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); await p.screenshot({path:D+`s-${id}-3.png`}); await p.context().close() }
}
