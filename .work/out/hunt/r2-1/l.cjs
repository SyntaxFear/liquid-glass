const D=__dirname+'/', T=process.env.T, id=process.env.ID
module.exports = async ({ open }) => {
 const p=await open(id,{theme:'dark',width:520,height:560});
 const c=p.locator('[aria-haspopup],[role=combobox]').first(); await c.click(); await p.waitForTimeout(4000); await p.screenshot({path:D+`l-${T}-${id}-0.png`})
 await p.evaluate(()=>document.documentElement.dataset.theme='light'); 
 await p.waitForTimeout(5000); await p.screenshot({path:D+`l-${T}-${id}-1.png`})
 await p.mouse.move(200,200); await p.mouse.wheel(0,3); await p.waitForTimeout(3000); await p.screenshot({path:D+`l-${T}-${id}-2.png`})
}
