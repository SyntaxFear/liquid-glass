// S='Keypad:a,full Wheel Wheels@dark'   scenes side by side in one browser
const { walk } = require('./rig.cjs')
module.exports = async (x) => { const F = process.env.F || 'one'; await Promise.all((process.env.S || 'Keypad').split(' ').map(async (one) => { const [a, theme] = one.split('@'), [s, c] = a.split(':'); try { await walk(x, F + '/' + s, { env: !process.env.NOENV, quick: !process.env.NOQUICK, theme, ...(c ? { cases: c.split(',') } : {}) }) } catch (e) { console.log('ENDED', one, e.message.slice(0, 200)) } })) }
