R='.work/trees/table2/src/'
def ed(p,*rs):
    s=open(R+p).read()
    for a,b,*n in rs:
        c=s.count(a); assert c==(n[0] if n else 1),(p,c,a[:90]); s=s.replace(a,b)
    open(R+p,'w').write(s)
s=open(R+'components/liquid-glass/glass-table.tsx').read()
i=s.index("/**\n * The ground of what stays while"); j=s.index("/** (Glass near the table")
a=['pointer-events-none','absolute','-z-1','invisible','bg-no-repeat',
 'top-[calc(-1*var(--glass-table-top,16px))]','end-[-16px]','start-[calc(-1*var(--glass-table-start,16px))]','bottom-[calc(-1*var(--glass-table-past,16px)-var(--glass-table-line,1px))]',
 '[clip-path:inset(var(--glass-table-top,16px)_16px_var(--glass-table-past,16px)_var(--glass-table-start,16px))]',
 'rounded-ss-[var(--glass-table-head,0px)]','rounded-es-[var(--glass-table-foot,0px)]',
 '[background-image:linear-gradient(0deg,color-mix(in_srgb,currentColor_var(--glass-table-edge,15%),transparent)_0_100%),linear-gradient(0deg,color-mix(in_srgb,currentColor_var(--glass-table-edge,15%),transparent)_0_100%),linear-gradient(0deg,color-mix(in_srgb,var(--glass-table-wash)_COVER,transparent)_0_100%)]',
 '[background-size:1px_100%,100%_var(--glass-table-line,1px),auto]','[background-position:calc(100%-16px)_0,0_calc(100%-var(--glass-table-past,16px)),0_0]',
 '[--ground:#f7f7f9]','[--cover:100%]','bg-[color-mix(in_srgb,var(--glass-table-ground,var(--ground))_var(--cover),transparent)]','backdrop-blur-[BLUR]']
pin='first:sticky first:start-0 first:z-2 '+' '.join('first:after:'+x for x in a)+' first:in-data-[glass-table-side]:after:visible first:in-data-[glass-ready]:after:[--cover:READY] rtl:first:after:[clip-path:inset(var(--glass-table-top,16px)_var(--glass-table-start,16px)_var(--glass-table-past,16px)_16px)] rtl:first:after:[background-position:16px_0,0_calc(100%-var(--glass-table-past,16px)),0_0] dark:first:after:[--ground:#08090a] [[data-glass-tone=light]_&]:first:after:[--ground:#f7f7f9] [[data-glass-tone=dark]_&]:first:after:[--ground:#08090a]'
s=s[:i]+'''/**
 * The first cell of a row while it stays. Its frost (FROST_STUCK's, as a class of its `after:`) lies under its
 * words and is there only once others are under it. (One for each cell and not one for the column: a row that
 * slides or folds takes its own along.) In it is a hairline at the column's edge, for a border would break the
 * rows' lines at rest; the row's own hairline (`--glass-table-line`, 0 in the last row) and as much of its wash as
 * it covers lie on it again: gradient-ok, flat colours. It reaches 16 px past the cell and is cut back to it,
 * because a frost is thin at its own edges and what is under it shows there. Only at the table's corners it ends
 * with the cell and is round itself (`-head`, `-foot`): Chromium does not cut a frost by the corners around it.
 */
const PINNED =
  \''''+pin+"'\n\n"+s[j:]
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r("&]:[--glass-table-past:0px]'","&]:[--glass-table-past:0px] [:last-child>:last-child>&]:[--glass-table-start:0px] [:last-child>:last-child>&]:[--glass-table-foot:var(--glass-table-corner)]'")
r("/** The frost over a side with more to show: 32 px of it, and 16 out of sight. */\nconst SIDE = `pointer-events-none absolute -inset-y-4 z-7 w-12 opacity-0 ${FROST}`","/** The frost over a side with more to show, with corners of its own (see PINNED). */\nconst SIDE = `pointer-events-none absolute inset-y-0 z-7 w-8 opacity-0 ${FROST_STUCK}`")
r("if (frost.current) (frost.current.firstElementChild as HTMLElement).style.opacity = el.scrollTop > (table.tHead?.offsetTop ?? 0) ? '1' : '0'","""const top = table.tHead?.offsetTop ?? 0
      if (frost.current) frost.current.style.visibility = el.scrollTop > top ? 'visible' : 'hidden'
      // (Under a caption the header is in the table's corner only once it has scrolled there.)
      const corner = !top || (stickyHeader && el.scrollTop > top)
      if (corner !== cornered && table.tHead) for (const [what, size] of [['top', '0px'], ['start', '0px'], ['head', 'var(--glass-table-corner)']]) table.tHead.style.setProperty(`--glass-table-${what}`, corner ? size : null)
      cornered = corner""")
r("    let side = false\n","    let side = false\n    let cornered = false\n")
r("      if (frost.current) frost.current.style.height","      if (stickyColumn) el.style.setProperty('--glass-table-corner', getComputedStyle(el).borderTopLeftRadius)\n      if (frost.current) frost.current.style.height")
r("  }, [stays, stickyColumn])","  }, [stays, stickyHeader, stickyColumn])")
r('className="relative isolate min-h-0 overflow-auto overscroll-x-contain outline-none"','className="relative isolate min-h-0 overflow-auto overscroll-x-contain rounded-[inherit] outline-none"')
r("`grid w-fit min-w-full ${","`grid w-fit min-w-full rounded-[inherit] ${")
i=s.index("            <span ref={frost}"); j=s.index("          )}\n",i)
s=s[:i]+'''            <span ref={frost} aria-hidden data-glass-skip="" className={`pointer-events-none invisible sticky start-0 top-0 z-3 w-[100cqi] self-start overflow-clip rounded-t-[inherit] [grid-area:1/1] ${stack ? '@max-[520px]/table:hidden' : ''}`}>
              {/* (It reaches past the header's foot, where it is cut off, and has the corners at its head.) */}
              <span className={`absolute inset-x-0 top-0 -bottom-4 rounded-t-[inherit] ${FROST_STUCK}`} />
            </span>
'''+s[j:]
r("${SIDE} -ms-4 start-0 ","${SIDE} start-0 rounded-s-[inherit] ")
r("${SIDE} -me-4 end-0 ","${SIDE} end-0 rounded-e-[inherit] ")
s=s.replace("transparent,#000_32px","transparent,#000")
i=s.index("  const look = 'flex min-h-0"); j=s.index("\n",i)
s=s[:i]+'''  // (The focus of the box is drawn over all of it, inside the rim: on the box itself its own mask and frosts would cover it.)
  const look = "relative flex min-h-0 flex-1 flex-col rounded-[inherit] has-[>*>:focus-visible]:after:pointer-events-none has-[>*>:focus-visible]:after:absolute has-[>*>:focus-visible]:after:inset-px has-[>*>:focus-visible]:after:z-8 has-[>*>:focus-visible]:after:rounded-[inherit] has-[>*>:focus-visible]:after:inset-ring-2 has-[>*>:focus-visible]:after:inset-ring-[#3291FF] has-[>*>:focus-visible]:after:content-['']"'''+s[j:]
open(R+'components/liquid-glass/glass-table.tsx','w').write(s)
ed('components/liquid-glass/glass-data-table.tsx',("// kit-ok: under the hand it is Resizable Panels' line, 30%; blue is the focus alone","// (Under the hand it is only thicker: blue is the focus alone.)"),(' hover:after:bg-current/30',''),(' active:after:bg-current/30',''))
