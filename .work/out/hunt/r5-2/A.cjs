const nest = require('./nest.cjs'), quick = require('./quick.cjs'), tab = require('./tab.cjs'), single = require('./single.cjs')
const only = process.env.ONLY
module.exports = async (x) => { const jobs = {
 a: () => nest(x, { H: 'popover', K: 'dialog,sheet,popover,hover,tooltip,menu,date,range,time,color' }), b: () => nest(x, { H: 'popover', K: 'emoji,emojiChild,confirm,confirmChild,command,lightbox,select,combobox' }),
 c: () => quick(x, { K: 'dialog,alert,sheet,popover,menu,dropdown,date,range,time' }), d: () => quick(x, { K: 'color,emoji,confirm,confirmChild,command,lightbox,select,phone' }),
 e: () => tab(x), f: () => single(x, { K: 'color,emoji,emojiChild,confirm,confirmChild,command,lightbox', M: 'c,d,r' }), g: () => quick(x, { TOUCH: 1 }),
 h: () => nest(x, { H: 'hover', K: 'dialog,sheet,popover,menu,date,color,emoji,confirm,select,combobox,lightbox,command' }), i: () => nest(x, { H: 'sheet', K: 'popover,menu,date,range,time,emoji,confirmChild,command,lightbox,select,dialog' }), j: () => nest(x, { H: 'modeless', K: 'dialog,popover,menu,emoji,confirm,select' }) , k: () => nest(x, { H: 'dialog', K: 'tooltip,menu,date,range,time,color,emoji,confirm,command,lightbox,select' }) }
 await Promise.all(only.split('').map((o) => jobs[o]().catch((e) => console.log('JOB', o, e.message.slice(0, 200))))) }
