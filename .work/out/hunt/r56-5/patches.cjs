module.exports = [
  ['glass-cookie-consent.tsx', 'const [chooses, setChooses] = useState(again)', 'const [chooses, setChooses] = useState(!!asked)'],
  ['glass-booking-slots.tsx', '(day ?? seen ?? today ?? clocked)?.slice(0, 7)', '(day ?? seen ?? [min, today ?? clocked].filter((one) => !!one).sort().at(-1))?.slice(0, 7)'],
]
