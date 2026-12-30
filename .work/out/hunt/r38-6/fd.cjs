module.exports = async (x) => { const L = require('./lib.js')('b', x), o = { width: 520, height: 440 }
  await L.case('MP emptied filled', 'MP', { data: 'none' }, [[{ data: 'a' }, 300], [{ '@theme': 'dark' }, 2500]], { o }) }
