// hunter 6 repair with hunter 3 grouping of letters, merged
module.exports=[
 [
  "glass-counter.tsx",
  "function buildColumns(el: HTMLElement, str: string) {\n  el.replaceChildren()\n  const cols: Column[] = []\n  for (const ch of str) {\n    if (!isDigit(ch)) {",
  "/** Whether a text is read from the right: by its first letter, as `dir=\"auto\"` has it. */\nconst isRtl = (text: string) => /[\\u0590-\\u08ff\\u200f\\ufb1d-\\ufefc]/.test(/[\\p{L}\\u061c\\u200e\\u200f]/u.exec(text)?.[0] ?? '')\n\nfunction buildColumns(root: HTMLElement, text: string): Column[] {\n  root.replaceChildren()\n  const right = isRtl(text)\n  root.dir = right ? 'rtl' : 'ltr'\n  if (!right) return signs(root, text)\n  // Its words stand whole (sign by sign their letters would come apart, and backwards), and its figures from the left.\n  return text.split(/(\\p{Nd}+(?:[.,:/٫٬’']\\p{Nd}+)*)/u).flatMap((part, i) => {\n    if (!part) return []\n    const el = root.appendChild(document.createElement('span'))\n    el.className = i % 2 ? 't-reel' : 't-reel-sep'\n    if (i % 2) el.dir = 'ltr'\n    else el.textContent = part\n    return i % 2 ? signs(el, part) : []\n  })\n}\n/** Each sign in a box of its own, a digit on its drum. */\nfunction signs(el: HTMLElement, str: string) {\n  const cols: Column[] = []\n  for (const ch of str.match(/[0-9]|[^0-9]+/g) ?? []) {\n    if (!isDigit(ch)) {"
 ],
 [
  "glass-counter.tsx",
  "aria-hidden dir=\"ltr\" className=\"t-reel\"",
  "aria-hidden dir={isRtl(first) ? 'rtl' : 'ltr'} className=\"t-reel\""
 ]
]