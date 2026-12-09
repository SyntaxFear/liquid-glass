from ed import ed
ed('glass-trace.tsx',
(r"import { createContext, useContext, useEffect,",r"""import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { createContext, useContext, useEffect,"""),
(r"import { GlassStatusDot } from './glass-status-dot'",r"""import { GlassStatusDot } from './glass-status-dot'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'"""),
(r"/** The pages behind a step or an answer, as chips:",r"""/** What the page of a chip is called: one tooltip for a list. Its pane is in the page once one of them was reached. */
function Tip({ controller }: { controller: ReturnType<typeof createTooltipController> }) {
  const [words, setWords] = useState<unknown>()
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={setWords}>
      {words ? <GlassTooltipContent className="wrap-anywhere">{words as string}</GlassTooltipContent> : null}
    </GlassTooltip>
  )
}

/** The pages behind a step or an answer, as chips:"""),
(r"""  const [all, setAll] = useState(false)
  const list""",r"""  const [all, setAll] = useState(false)
  const [tips] = useState(createTooltipController)
  const list"""),
(r"""  return (
    <ul ref={list} aria""",r"""  const chips = (
    <ul ref={list} aria"""),
(r""" title={own ? source.title : undefined} data-glass""",r""" data-glass"""),
(r"""            {own ? (
              link
            ) : (""",r"""            {own ? (
              // (The title is among the link's own words: a screen reader is not told it twice.)
              <TooltipTrigger controller={tips} payload={source.title} render={({ 'aria-describedby': _, type: __, children: ___, ...props }) => cloneElement(link, props as object)} />
            ) : ("""),
(r"""          </GlassSoftButton>
        </li>
      )}
    </ul>
  )
}""",r"""          </GlassSoftButton>
        </li>
      )}
    </ul>
  )
  // (With numbers, the card of the GlassCitations around them says it.)
  if (!own) return chips
  return (
    <>
      {chips}
      <Tip controller={tips} />
    </>
  )
}"""),
)
ed('glass-trace.tsx',(r"import { createContext, useContext, useEffect,",r"import { cloneElement, createContext, useContext, useEffect,"))
ed('glass-questionnaire.tsx',(r"tabular-nums transition-[background-color,color] duration-150",r"tabular-nums transition-[background-color,color,scale] duration-150 motion-safe:active:scale-[0.97]"))
ed('glass-attachment.tsx',(r"pad: 'gap-2 p-1.5 pe-3'",r"pad: 'gap-2 p-1.5 pe-4'"))
ed('glass-voice-input.tsx',(r"""                  <GlassStatusDot tone={over ? 'neutral' : 'red'} pulse={!over} />""",r"""                  {/* (The bin stands beside it as it is slid to: two reds would touch.) */}
                  <span className={`inline-flex transition-opacity duration-150 ${armed ? 'opacity-0' : ''}`}>
                    <GlassStatusDot tone={over ? 'neutral' : 'red'} pulse={!over} />
                  </span>"""))
