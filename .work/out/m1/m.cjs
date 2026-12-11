const { montage, launch, run } = require('/home/user/liquid-glass/.work/tools/lib.cjs')
;(async () => { const b = await launch(); const f = process.argv.slice(3).map((n) => [n, `${__dirname}/${n}.png`]); await montage(b, `${__dirname}/${process.argv[2]}.png`, 4, 480, f); await b.close() })()
