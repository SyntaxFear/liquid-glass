const D=__dirname+'/'
module.exports = async ({ open }) => {
 const p=await open('long&cols=3',{theme:'dark',width:1100,height:1300,nogl:true}); await p.addStyleTag({content:'main{max-width:1080px!important}'}); await p.screenshot({path:D+'l-long.png',fullPage:true})
 const q=await open('long&cols=1',{theme:'dark',phone:true,nogl:true}); console.log('phone width',await q.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])); await q.screenshot({path:D+'l-phone.png',fullPage:true})
 const r=await open('g&cols=1&filled&long',{theme:'dark',phone:true,nogl:true}); console.log('phone width g',await r.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]))
 const s=await open('f&cols=3&errs',{theme:'dark',width:1100,height:1300}); await s.addStyleTag({content:'main{max-width:1080px!important}'}); await s.waitForTimeout(1500); await s.screenshot({path:D+'l-gl.png',fullPage:true})
}
