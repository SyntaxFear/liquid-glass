from ed import ed
ed('glass-trace.tsx',(r"duration-150 active:scale-[0.97] motion-reduce:active:scale-100 after",r"duration-150 motion-safe:active:scale-[0.97] after"))
ed('glass-voice-input.tsx',(r"opacity-70 active:scale-[0.97] motion-reduce:active:scale-100 hover",r"opacity-70 motion-safe:active:scale-[0.97] hover"),
(r"(wayOut.current?.offsetWidth ?? 0) - 8)",r"(wayOut.current?.offsetWidth ?? 0) - 9)"),(r"and 8 px short of the words it goes towards:",r"and 8 px short of the words it goes towards (and 1 for the pill's edge):"))
ed('glass-attachment.tsx',
(r"<GlassFileName name={file.name} className",r"<GlassFileName name={file.name} title={undefined} className"),
(r"""  if (!tile) return <div {...frame}>{inside}</div>
""",""),
(r"{tile && !group && <Tip",r"{!group && <Tip"),
(r"payload={failed ? `${file.name}: ${failedLabel}` : file.name}",r"payload={failed && tile ? `${file.name}: ${failedLabel}` : file.name}"),
(r"(All of the tile, so that it is there over a picture that is only looked at, too. What it says is read out by the tile itself.)",r"(All of it, so that it is there over a picture that is only looked at, too. What it says is read out by the attachment itself.)"),
(r"/** The name of a tile, which has no room for it: one tooltip for a group.",r"/** The name of a tile, which has no room for it, and all of one that a row has cut: one tooltip for a group."),
(r"but the tooltip with a tile's name,",r"but the tooltip with its whole name,"),
)
