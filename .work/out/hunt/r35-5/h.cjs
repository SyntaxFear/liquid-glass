// what: helpers
exports.box = (l) => l.boundingBox()
exports.corners = (b, i = 1) => ({ 'left': [b.x + i, b.y + b.height / 2], 'right': [b.x + b.width - i, b.y + b.height / 2], 'top': [b.x + b.width / 2, b.y + i], 'bottom': [b.x + b.width / 2, b.y + b.height - i], mid: [b.x + b.width / 2, b.y + b.height / 2] })
exports.log = (p) => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l.join() })
