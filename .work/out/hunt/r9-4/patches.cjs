module.exports=[
['glass-menu.tsx','if (asChild || !popup) return <MenuTrigger render={onlyChild(children)} {...rest} />','if (asChild || !popup) {\n    const child: any = onlyChild(children)\n    return <MenuTrigger render={child} disabled={child.props.disabled} {...rest} />\n  }'],
['glass-dropdown-menu.tsx','if (asChild || !popup) return <MenuTrigger render={onlyChild(children)} {...rest} {...press} />','if (asChild || !popup) {\n    const child: any = onlyChild(children)\n    return <MenuTrigger render={child} disabled={child.props.disabled} {...rest} {...press} />\n  }'],
['glass-trace.tsx','<GlassHoverCardContent className="w-80">','<GlassHoverCardContent side="top" className="w-80">'],
['glass-lightbox.tsx','transition-opacity duration-200 *:size-full *:rounded-none! *:object-contain starting:opacity-0','transition-opacity duration-200 *:size-full *:rounded-none! *:object-contain starting:opacity-0 group-data-[ending-style]/lightbox:**:animate-none!'],
['glass-calendar.tsx',`    <div ref={root} onKeyDown={onKeyDown} className={className}>`,`    <div ref={root} onKeyDown={onKeyDown} onClickCapture={onPress} className={className}>`],
['glass-calendar.tsx',`  return (
    <div ref={root} onKeyDown={onKeyDown}`,`  // A day the range that has only begun cannot reach begins another: without a keyboard nothing else lets go of it.
  const onPress = (event: { target: EventTarget }) => {
    const day = choosing && (event.target as Element).closest<HTMLElement>('[data-value][data-disabled]:not([data-unavailable])')
    if (day) day.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
  }
  return (
    <div ref={root} onKeyDown={onKeyDown}`],
]
// (the second first: both begin at the same line)
module.exports.reverse()
