// node go.cjs slot : builds <name> with lay beside it and runs its test
const S = require('../../../tools/scenes.cjs'), n = process.argv[2]
S.run('main', [n, 'lay', ...(process.env.WITH || '').split(',').filter(Boolean)], async (x) => { try { await require('./' + n + '.cjs')(x) } catch (e) { x.ok('ran to the end', false, e.message.slice(0, 600)) } }, { ssr: !!process.env.SSR })
