module.exports = [
  ['glass-booking-slots.tsx', "const [was, setWas] = useState(value)\n  if (value !== was) {\n    setWas(value)\n    if (value !== pressed) {\n      setPressed(null)\n      if (value) {", "const [was, setWas] = useState(held)\n  if (held !== was) {\n    setWas(held)\n    if (timeAt(held) !== pressed) {\n      setPressed(null)\n      if (held) {"],
]
