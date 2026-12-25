const D=__dirname+'/'
module.exports = async ({ open, ok }) => {
  for (const [n,u,o] of [['long2','long&cols=3&x=1',{nogl:true}],['longph2','long&cols=3&ph',{nogl:true}],['longphone','long&cols=1',{phone:true,nogl:true}]]) {
    const p = await open(u, { theme: 'dark', width: 1100, height: 1500, ...o })
    await p.addStyleTag({content:'main{max-width:1080px!important}'}); await p.waitForTimeout(500)
    await p.screenshot({ path: D+'g-'+n+'.png', fullPage: true })
    console.log(n,'page',await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]))
    await p.context().close()
  }
}
