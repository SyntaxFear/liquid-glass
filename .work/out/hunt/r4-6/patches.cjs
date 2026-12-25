const T="{does && !plain && near && (\n                <div className={`${FROST_PILL} ${TRAY} ${s.tray} ${reacting ? 'visible! opacity-100!' : ''}`}>"
module.exports=[
// 1: the place is held before it is noted anew
['glass-message-scroller.tsx',"    look,\n    destroy","    look: hold,\n    destroy"],
// 2: a size of yours takes the place of `size-full`
['glass-aspect-ratio.tsx',"relative size-full overflow-clip ${phase === 'failed'","relative ${/(^|\\s)!?size-/.test(className) ? 'shrink-0' : 'size-full'} overflow-clip ${phase === 'failed'"],
// 3: a message that is only files has its buttons beside them
['glass-message.tsx',"          {attachments}\n","          {attachments && !said && does ? (\n            <div className=\"relative max-w-full rounded-[20px] outline-offset-2 outline-[#3291FF] group-focus-visible/message:outline-2\">\n              {attachments}\n              {!plain && near && (\n                <div className={`${FROST_PILL} ${TRAY} ${s.tray} ${reacting ? 'visible! opacity-100!' : ''}`}>\n                  {buttons}\n                  {time && (<span data-glass-message-when=\"\" className={`px-1 text-xs whitespace-nowrap tabular-nums ${QUIET}`}>{time}</span>)}\n                </div>\n              )}\n            </div>\n          ) : attachments}\n"],
]
