module.exports = async (x) => { for (const n of (process.env.R ?? 'nino').split(' ')) await require('./' + n + '.cjs')(x) }
