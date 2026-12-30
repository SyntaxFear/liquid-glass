// Goes with r38-7's patch 1 (an <img> under the glass that becomes another): the same for the ground that holds the glass, whose picture is changed by class or style.
module.exports = [
  ...require('../r38-7/patches.cjs').filter(([f]) => f === 'engine.ts').slice(0, 1),
  ['engine.ts', "  const touched = new Set<Element>()\n", "  const touched = new Set<Element>()\n  /** The gradient or picture each of them had: glass on it shows that too. */\n  const images = new WeakMap<Element, string>()\n"],
  ['engine.ts', "    const now = new Map<Element, ReturnType<typeof groundOf>>()\n    let turned = false\n", "    const now = new Map<Element, ReturnType<typeof groundOf>>()\n    let turned = false\n    const others = [...touched].filter((el) => {\n      const [was, is] = [images.get(el), getComputedStyle(el).backgroundImage]\n      images.set(el, is)\n      return was !== undefined && was !== is\n    })\n"],
  ['engine.ts', "      const was = host && grounds.get(host)\n", "      if (host && others.some((el) => el !== host && el.contains(host))) {\n        v.dirty = turned = true\n        continue\n      }\n      const was = host && grounds.get(host)\n"],
  ['engine.ts', "    watched.add(el)\n    groundWatch", "    watched.add(el)\n    images.set(el, getComputedStyle(el).backgroundImage)\n    groundWatch"],
]
