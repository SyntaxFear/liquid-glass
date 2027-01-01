module.exports=[...require('./patches.cjs'),
['dom-snapshot.ts',"';opacity:1;position:static;margin:0'","';opacity:1;position:static;margin:0;padding:0;border:0'"],
['dom-snapshot.ts',"? style.fill + style.stroke + style.stopColor : ''","? ['fill', 'stroke', 'stop-color', 'display', 'opacity', ...PLACES].map((name) => style.getPropertyValue(name)).join() : ''"],
]
