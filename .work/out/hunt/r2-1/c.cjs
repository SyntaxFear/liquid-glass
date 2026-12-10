const D=__dirname+'/'
module.exports = async ({ open, ok }) => {
  for (const [n,extra,o] of [['sm','&filled&size=sm',{}],['lg','&filled&size=lg',{}],['rtl','&filled',{dir:'rtl'}],['phone','&filled&cols=1',{phone:true}],['phone-empty','&cols=1',{phone:true}],['smempty','&size=sm',{}]]) {
    const p = await open('f'+(o.phone?'':'&cols=3')+extra, { theme: 'dark', width: 1100, height: 1300, nogl:true, ...o })
    await p.addStyleTag({content:'main{max-width:1080px!important}'}); await p.waitForTimeout(300)
    await p.screenshot({ path: D+'c-'+n+'.png', fullPage: true })
    console.log('##',n)
    console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-h]')].map(f=>{
      const c=f.querySelector('input:not([type=hidden]):not([aria-hidden=true]),textarea:not([aria-hidden=true]),select,[contenteditable],button'); const host=c.closest('[data-glass-host]')??f.querySelector('[data-glass-host]')
      const s=getComputedStyle(c),r=c.getBoundingClientRect(),h=host.getBoundingClientRect()
      return [f.dataset.h.padEnd(11),'font',s.fontSize,s.fontWeight,'col',s.color.slice(0,30),'host',Math.round(h.width)+'x'+Math.round(h.height),'text x',(r.left+parseFloat(s.paddingLeft)-h.left).toFixed(1),'mid',((r.top+r.bottom)/2-h.top).toFixed(1),'overflowX',c.scrollWidth-c.clientWidth].join(' ')}).join('\n')))
    if(o.phone) console.log('page wide',await p.evaluate(()=>document.documentElement.scrollWidth))
    await p.context().close()
  }
}
