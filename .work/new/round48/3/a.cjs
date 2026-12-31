module.exports = async (x) => { for (const n of process.env.S.split(',')) await require('./' + n + '.cjs')(x) }
