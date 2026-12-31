module.exports = (x) => require('./' + (process.env.S || 'fest' + 1) + '.cjs')(x)
