module.exports = (x) => require('./' + (process.env.S || 'pod' + 1) + '.cjs')(x)
