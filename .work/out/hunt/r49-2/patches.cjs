module.exports = [
 ['glass-back-to-top.tsx', "  const stop = () => {\n    clearTimeout(timer)\n    off.abort()", "  const stop = () => {\n    clearTimeout(timer)\n    // (A finger that only rests on it, too.)\n    box.scrollTo({ top: box.scrollTop, behavior: 'instant' })\n    off.abort()"],
 ['glass-map.tsx', "      if (motion) dragged = event.pointerType !== 'mouse' && motion.kind === 'slide'", "      // (The last of its way is not seen: a press then is one on what lies there.)\n      if (motion) dragged = event.pointerType !== 'mouse' && motion.kind === 'slide' && Math.hypot(motion.off.x.v, motion.off.y.v) > THROW.least"],
]
