const S=__dirname+'/', t4=require('./t4.cjs')
module.exports=async(x)=>{ await t4(x); const {open,ok}=x
 let p=await open('glass-choice-card-basic'); await p.getByRole('radio').first().focus(); await p.keyboard.press('ArrowRight'); await p.mouse.move(5,5); await p.waitForTimeout(900); const c=p.locator('[data-choice-card]').nth(1); ok('ring round the card',(await c.evaluate(e=>getComputedStyle(e).outline)).includes('solid 2px'),await c.evaluate(e=>getComputedStyle(e).outline)); await p.screenshot({path:S+'s-choice.png'}); await p.context().close()
}
