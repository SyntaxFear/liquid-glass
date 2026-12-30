// The colour (or the name) of what is under the glass changes: the glass shows the new one at once.
module.exports = async (x) => { const L = require('./lib.js')('tone', x)
  for (const s of (process.env.S ?? 'Bars Line Area Radar Funnel Candle Org Plot').split(' ')) await L.case(s, s, {}, [[{ tone: 'red' }, 1500]], { o: { width: 460, height: 420 }, lim: 60 }) }
