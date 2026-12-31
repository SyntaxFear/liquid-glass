module.exports = (x) => require('./dash' + (process.env.PART ?? 1) + '.cjs')(x)
