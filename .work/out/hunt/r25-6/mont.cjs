// node mont.cjs name cols width : all tmp-name-*.png into a sheet
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'); const [n, c = 4, w = 420] = process.argv.slice(2)
;(async () => { const b = await lib.launch(); const f = fs.readdirSync(__dirname).filter((x) => x.startsWith(`tmp-${n}`) || x.startsWith(`pic-${n}`)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })); await lib.montage(b, `${__dirname}/sheet-${n}.png`, +c, +w, f.map((x) => [x, `${__dirname}/${x}`])); f.forEach((x) => fs.unlinkSync(`${__dirname}/${x}`)); await b.close() })()
