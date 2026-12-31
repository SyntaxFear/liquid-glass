module.exports = (x) => require('./shop' + (process.env.PART ?? 1) + '.cjs')(x)
