// Item: beside the three dots the words and `meta` wrap on their own; the dots stay at the end. (Notification Center in a sidebar.)
module.exports = [
  ['glass-item.tsx', "        <div className={`${actions ? (swipes && menu ? 'min-w-[min(100%,3.5rem)]' : 'min-w-[min(100%,7rem)]') : isWord(meta) ? (swipes && menu ? 'min-w-[min(100%,3.5rem)]' : 'min-w-[min(100%,5rem)]') : 'min-w-0'} flex-1",
    "        <div className={swipes && menu ? `flex min-w-0 flex-1 items-center gap-[inherit] ${actions || isWord(meta) ? 'flex-wrap' : ''}` : 'contents'}>\n        <div className={`${actions ? (swipes && menu ? 'min-w-[min(100%,3.5rem)]' : 'min-w-[min(100%,7rem)]') : isWord(meta) ? 'min-w-[min(100%,5rem)]' : 'min-w-0'} flex-1"],
  ['glass-item.tsx', "gap-2\">{actions}</div>}\n        {swipes && menu && (", "gap-2\">{actions}</div>}\n        </div>\n        {swipes && menu && ("],
]
