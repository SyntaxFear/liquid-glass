module.exports = [
  ['glass-item.tsx', "<div className={swipes && menu ? `flex min-w-0 flex-1 items-center gap-[inherit] ${actions || isWord(meta) ? 'flex-wrap' : ''}` : 'contents'}>", "<div className={`rounded-[inherit] ${swipes && menu ? `flex min-w-0 flex-1 items-center gap-[inherit] ${actions || isWord(meta) ? 'flex-wrap' : ''}` : 'contents'}`}>"],
  ['glass-ask-button.tsx', "if (!done) setSaid('idle')", "if (!done) setSaid((now) => (now === 'done' ? 'idle' : now))"],
  ['glass-address-input.tsx', "return !query || (others", "return plainName(label ?? '') === query ? 6 : !query || (others"],
]
