module.exports = async ({ open }) => { for (const d of ['stay','club']) { const h = await open(d,{}).catch(()=>null); if (h) { console.log(d, 'ok', h.errs.join('|')); await h.close() } } }
