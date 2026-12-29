module.exports = [
  ['glass-masked-input.tsx', "      at = forward && one.chars[from] === HOLE ? to : from\n", "      at = forward && one.chars[from] === HOLE ? to : from\n      // (Written right behind open places, as Delete leaves the caret: it goes into the first of them, and not over what comes next.)\n      if (written && from === to) {\n        let open = at\n        while (one.chars[open - 1] === HOLE) open--\n        const [char] = charsOf(written, uppercase)\n        if (open < at && char && one.mask.slots[open](char)) at = open\n      }\n"],
]
