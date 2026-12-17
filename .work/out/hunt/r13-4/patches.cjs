module.exports = [
  ['glass-floating-window.tsx', "aria-labelledby={`${id}-title`}", "aria-labelledby={minimized ? `${id}-pill` : `${id}-title`}"],
  ['glass-floating-window.tsx', "          inert={!minimized}\n          aria-expanded={false}", "          id={`${id}-pill`}\n          inert={!minimized}\n          aria-expanded={false}"],
  ['glass-rich-text-editor.tsx', `          <div className="flex items-center gap-1">
            <Address`, `          <div
            className="flex items-center gap-1"
            // (It stands in the text for the keys: Tab past either end goes back there, not to the end of the page.)
            onKeyDown={(event) => {
              const stops = event.currentTarget.querySelectorAll('input,button,a')
              if (event.key !== 'Tab' || event.target !== stops[event.shiftKey ? 0 : stops.length - 1]) return
              event.preventDefault()
              onLinking(false)
              editor.focus()
            }}
          >
            <Address`],
]
