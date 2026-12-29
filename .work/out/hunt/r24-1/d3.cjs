const D=__dirname
module.exports = async ({ open, ok }) => {
  let p = await open('glass-flip-clock-wall',{theme:'dark'}); await p.getByText('Tokyo').last().click(); await p.waitForTimeout(150); await p.screenshot({path:D+'/f0.png'}); await p.waitForTimeout(1200); await p.screenshot({path:D+'/f1.png'}); await p.context().close()
  p = await open('glass-testimonial-glass',{}); await p.screenshot({path:D+'/f2.png'}); await p.context().close()
  p = await open('glass-testimonial-basic',{phone:true,nogl:true}); await p.getByRole('button',{name:'Read more'}).tap(); await p.waitForTimeout(500); await p.screenshot({path:D+'/f3.png',fullPage:true}); await p.keyboard.press('Tab'); await p.context().close()
  p = await open('glass-flip-clock-basic',{phone:true}); await p.waitForTimeout(1100); await p.screenshot({path:D+'/f4.png'}); await p.context().close()
}
