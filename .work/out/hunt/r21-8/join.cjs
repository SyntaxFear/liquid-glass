const { montage } = require('/home/claude/liquid-glass/.work/tools/lib.cjs'), fs = require('fs')
module.exports = async ({ browser }) => { const f = fs.readdirSync(__dirname).filter((x) => /^p-.*png$/.test(x) && !/kbd|separator|typography|code-block/.test(x))
 for (const m of ['light', 'dark']) await montage(browser, __dirname + '/all-' + m + '.png', m === 'light' ? 5 : 7, m === 'light' ? 400 : 280, f.filter((x) => x.endsWith(m + '.png')).map((x) => [x.slice(8, -4), __dirname + '/' + x])) }
