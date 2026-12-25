const D=__dirname+'/'
module.exports = async ({ open }) => { let p = await open('glass-event-calendar-basic',{theme:'dark',width:900,height:900}); await p.waitForTimeout(1500); await p.screenshot({path:D+'b1.png',clip:{x:60,y:60,width:420,height:320}}); await p.context().close()
p = await open('glass-date-reel-basic',{theme:'dark',width:900,height:600,nogl:true}); await p.waitForTimeout(2500); await p.screenshot({path:D+'b2.png',clip:{x:240,y:60,width:420,height:320}}); await p.context().close() }
