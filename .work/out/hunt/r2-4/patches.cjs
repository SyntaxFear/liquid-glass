module.exports=[
['glass-popup.tsx','!!page.ctx && (page.stale || (key','!!page.ctx && (page.stale || recoloured || (key'],
['glass-dialog.tsx',"'flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5'","'flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5 wrap-break-word'"],
['glass-dialog.tsx',"text-[17px] leading-[22px] font-semibold text-pretty ${className}","shrink-0 text-[17px] leading-[22px] font-semibold text-pretty ${className}"],
['glass-dialog.tsx',"`-mt-2.5 text-[15px] leading-5 text-pretty opacity-70 ${className}`","`-mt-2.5 min-h-0 overflow-y-auto overscroll-contain text-[15px] leading-5 text-pretty opacity-70 ${NO_BARS} ${className}`"],
['glass-dialog.tsx',"  return <DialogDescription className={`-mt","  return <><DialogDescription className={`-mt"],
['glass-dialog.tsx',"${NO_BARS} ${className}`} {...rest} />","${NO_BARS} ${className}`} {...rest} /><GlassScrollBar /></>"],
['glass-dialog.tsx',"import { useFullWindow } from './glass-gutter'","import { useFullWindow } from './glass-gutter'\nimport { GlassScrollBar, NO_BARS } from './glass-scroll-bar'"],
['glass-dialog.tsx',"`-mx-2 mt-2.5 flex gap-2.5 ","`-mx-2 mt-2.5 flex shrink-0 gap-2.5 "],
['glass-sheet.tsx',"'flex flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5'","'flex flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5 wrap-break-word'"],
['glass-popover.tsx',"flex-col rounded-[26px] p-4 text-[15px]","flex-col rounded-[26px] p-4 text-[15px] wrap-break-word"],
['glass-tooltip.tsx',"leading-5 font-medium text-pretty","leading-5 font-medium text-pretty wrap-anywhere"],
['glass-toast.tsx',"flex min-w-0 flex-1 flex-col gap-0.5 py-0.5","flex min-w-0 flex-1 flex-col gap-0.5 py-0.5 wrap-anywhere"],
['glass-floating-window.tsx',"min-h-full overflow-clip ${has('p|px","min-h-full overflow-clip wrap-break-word ${has('p|px"],
['glass-floating-window.tsx',`        if (event.key !== 'Escape' || event.defaultPrevented || isComposing(event)) return
        event.preventDefault()
        if (!float.current?.cancel()) close()`,`        if (event.key !== 'Escape' || event.defaultPrevented || isComposing(event)) return
        // (What is open in it hears Escape at the document, after this: its turn comes first.)
        addEventListener('keydown', (late) => {
          if (late !== event.nativeEvent || late.defaultPrevented) return
          late.preventDefault()
          if (!float.current?.cancel()) close()
        }, { once: true })`],
['glass-popconfirm.tsx',"'group/glass w-72 max-w-","'group/glass flex w-72 flex-col max-w-"],
['glass-popconfirm.tsx',"`${QUESTION} ${WORDS} overflow-visible! ${POP}`","`${QUESTION} ${WORDS} ${OPENED_ROOM} overflow-visible! ${POP}`"],
['glass-popconfirm.tsx',"`${QUESTION} ${WORDS} ${OVER_EDGE}`","`${QUESTION} ${WORDS} ${OVER_EDGE} ${OVER_ROOM.edge}`"],
['glass-popconfirm.tsx','className="flex flex-col gap-3 [filter','className="flex min-h-0 flex-col gap-3 [filter'],
['glass-popconfirm.tsx','<div className="flex flex-col gap-1 px-2 pt-1.5 wrap-break-word">','<div className={`flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain px-2 pt-1.5 wrap-break-word *:shrink-0 ${NO_BARS}`}>'],
['glass-popconfirm.tsx',"      {/* Side by side in one width","      <GlassScrollBar />\n      {/* Side by side in one width"],
['glass-popconfirm.tsx','flex flex-wrap-reverse gap-2.5','flex shrink-0 flex-wrap-reverse gap-2.5'],
['glass-popconfirm.tsx',"import { GlassSpinner","import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'\nimport { OVER_ROOM } from './glass-popup'\nimport { OPENED_ROOM } from './glass-parts'\nimport { GlassSpinner"],
['glass-image-cropper-dialog.tsx','stageClassName="rounded-[24px]"','stageClassName="h-[min(100vw-3.75rem,26.25rem,100dvh-11.5rem)] rounded-[24px]"'],
]
