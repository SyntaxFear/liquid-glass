// duration-picker: other wheels and another value in one render leave no entry of the old value on them
module.exports = [['glass-duration-picker.tsx', "  if (odd.of !== wheels || more.some(", "  if (odd.of !== wheels && value !== undefined && value !== held) {\n    setHeld(value)\n    setOdd({ of: wheels, rows: [] })\n  } else if (odd.of !== wheels || more.some("]]
