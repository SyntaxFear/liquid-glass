module.exports = (x) => require('./' + (process.env.S || 'gym' + 1) + '.cjs')(x)
