module.exports = [
// droplets of a row under reduced motion: their springs are made on the way out, which is never gone there
['glass-layer.tsx', "for (const b of budSprings) {\n            b.x = drop.x\n            b.v = 0\n          }", "for (let i = 0; i < buds.length; i++) budSprings[i] = { x: drop.x, v: 0 }"],
]
