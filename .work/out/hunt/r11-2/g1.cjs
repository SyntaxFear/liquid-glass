// with the glass drawn: what the first screen of each page looks like, dark and light
module.exports = async ({ open }) => { for (const [d, pg, theme, touch] of JSON.parse(process.env.S)) { const h = await open(d, { pg, theme, touch, gl: true }); await h.wait(1500); await h.shot(`g-${d}-${pg}-${theme}${touch ? '-p' : ''}`); console.log(h.errs.join('|')); await h.close() } }
