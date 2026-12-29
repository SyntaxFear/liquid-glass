module.exports = [
  ['glass-coupon.tsx', "const isWord = (node", "/** About how long the longest word is, in small Latin letters. (Capitals and other scripts are wider; Chinese, Japanese and Thai break between any two.) */\nconst longest = (offer: ReactNode) =>\n  typeof offer === 'string' ? Math.max(0, ...offer.split(/[\\s-]|(?=[\\u0e00-\\u0e7f\\u3040-\\u9fff\\uac00-\\ud7af])/).map((word) => [...word].reduce((sum, letter) => sum + (/[a-zß-ÿ\\d.,%]/.test(letter) ? 1 : 1.25), 0))) : 0\n\nconst isWord = (node"],
  ['glass-coupon.tsx', "  const taken = applied && !expired\n", "  // (A word that is longer than \"delivery\" gets a wider stub and smaller letters, and is not torn.)\n  const long = longest(offer)\n\n  const taken = applied && !expired\n"],
  ['glass-coupon.tsx', 'stubWidth="9rem"', "stubWidth={long > 8 ? '11rem' : '9rem'}"],
  ['glass-coupon.tsx', 'dir="auto" className="min-w-0 text-[28px] leading-8 font-semibold', "dir=\"auto\" style={long > 8 ? { '--offer': `${Math.max(14, Math.min(28, Math.floor(232 / long)))}px` } as CSSProperties : undefined} className=\"min-w-0 text-[28px] leading-[1.15] @min-[25rem]/tear:text-[length:var(--offer,28px)] font-semibold"],
  ['glass-coupon.tsx', "type HTMLAttributes,", "type CSSProperties, type HTMLAttributes,"],
  ['glass-booking-slots.tsx', "onBlur={() => setTimeout(() => (within.current = !!list.current?.contains(document.activeElement)))}", "onBlur={({ relatedTarget }) => (relatedTarget ? (within.current = !!list.current?.contains(relatedTarget)) : setTimeout(() => (within.current = !!list.current?.contains(document.activeElement))))}"],

  ['glass-pricing-table.tsx', 'max-w-48 min-w-24 text-center! text-pretty wrap-anywhere whitespace-normal text-inherit!', 'max-w-48 min-w-24 text-center! text-pretty wrap-break-word whitespace-normal text-inherit!'],
  ['glass-pricing-table.tsx', 'max-w-48 text-center wrap-anywhere whitespace-normal tabular-nums', 'max-w-48 text-center wrap-break-word whitespace-normal tabular-nums'],
  ['glass-pricing-table.tsx', 'max-w-64 min-w-28 font-normal! wrap-anywhere whitespace-normal', 'max-w-44 min-w-28 font-normal! wrap-break-word whitespace-normal sm:max-w-64'],
]
