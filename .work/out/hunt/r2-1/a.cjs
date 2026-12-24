const D=__dirname+'/'
module.exports = async ({ open, ok }) => {
  for (const [n,extra] of [['filled','&filled'],['disabled','&filled&disabled'],['ro','&filled&ro'],['errs','&errs']]) {
    const p = await open('f&cols=3'+extra, { theme: 'dark', width: 1100, height: 1100 })
    await p.addStyleTag({content:'main{max-width:1080px!important}'})
    await p.waitForTimeout(900)
    await p.screenshot({ path: D+'a-'+n+'.png', fullPage: true })
    await p.context().close()
  }
}
