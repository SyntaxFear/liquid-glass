module.exports = [
  // A band's name that is a little longer than 24 px ("16000"): every second one stands, and none is cut or touches the next. (No more than 40 px is asked for: words are cut as before.)
  ['glass-equalizer.tsx', 'Math.ceil((WORD * bands.length) / size.width)', "Math.ceil((Math.max(WORD, ...bands.map(({ label }) => (/^[\\d.,]+k?$/.test(label) ? 6 + 6.5 * label.length : 0))) * bands.length) / size.width)"],

  // Under 640 px the letters are 16 px, and a code of four digits is 41 px wide in 40: "12…" once the field is left.
  ['glass-card-input.tsx', "cvc: '@[25.75rem]:w-10 @[25.75rem]:flex-none', high: 'h-[38px]'", "cvc: '@[25.75rem]:w-11 sm:@[25.75rem]:w-10 @[25.75rem]:flex-none', high: 'h-[38px]'"],
]
