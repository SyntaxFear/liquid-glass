module.exports = (x) => require('./studio' + (process.env.PART ?? 1) + '.cjs')(x)
