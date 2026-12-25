const o=__dirname+'/'
module.exports=async({open,ok})=>{
 const p=await open('site',{theme:'dark',phone:true})
 const W=async n=>{const w=await p.evaluate(()=>[document.documentElement.scrollWidth,document.scrollingElement.scrollLeft,innerWidth]);ok(n+' width',w[0]<=390&&w[1]===0,w+'')}
 const s=async n=>{await p.waitForTimeout(900);await W(n);await p.screenshot({path:o+`ph-${n}.png`})}
 await s('0')
 await p.tap('nav[aria-label=Breadcrumb] [aria-haspopup=menu], [data-crumb] [aria-haspopup=menu]').catch(e=>ok('crumb dots',false,e.message.slice(0,200)));await s('1crumb');await p.keyboard.press('Escape');await p.waitForTimeout(500)
 await p.evaluate(()=>scrollTo(0,500));await s('2scrolled')
 await p.locator('header button').last().tap();await s('3sheet');await p.keyboard.press('Escape');await p.waitForTimeout(700)
 await p.locator('button:has-text("On this page"), button:has-text("Getting"),button:has-text("Where to")').first().tap().catch(e=>ok('toc',false,e.message.slice(0,200)));await s('4toc')
 await p.locator('[data-glass-popup] a:has-text("Questions")').first().tap().catch(e=>ok('toc link',false,e.message.slice(0,200)));await p.waitForTimeout(900);await s('5questions')
 await p.locator('button:has-text("Who may")').tap();await s('6acc')
 await p.locator('button[aria-label=Add]').last().tap();await s('7fab')
 await p.keyboard.press('Escape');await p.evaluate(()=>scrollTo(0,99999));await s('8end')
}
