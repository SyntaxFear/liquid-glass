const A = require('/home/user/liquid-glass/.work/out/hunt/r25-2/audit.cjs')
module.exports = async (x) => { const c = process.env.ONLY; await A.round(x, 'a', c, { widths: process.env.WID ? [+process.env.WID] : [1280, 390], pics: (process.env.PICS || '').split(',') }) }
