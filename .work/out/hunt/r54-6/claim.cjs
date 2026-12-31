module.exports = (x) => require('./' + (process.env.S || 'claim' + 1) + '.cjs')(x)
