module.exports = [
  // B1 comment-thread: the whole field, and the words under it, are in sight as it opens and when it could not be sent
  ['glass-comment-thread.tsx', "el?.setSelectionRange(el.value.length, el.value.length)\n  }, [asked])", "el?.setSelectionRange(el.value.length, el.value.length)\n  }, [asked])\n  // (At the foot of a sheet or a page the caret alone would be brought in sight, and not the buttons, nor the words that it was not sent.)\n  useEffect(() => {\n    if ((asked || state === 'failed') && box.current?.contains(document.activeElement)) box.current.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' })\n  }, [asked, state])"],
  ['glass-comment-thread.tsx', "import { fills, FOCUS, Glyph, TONE, TURNS } from", "import { fills, FOCUS, Glyph, still, TONE, TURNS } from"],
  // B2 flow-diagram and every chart (useReading): what the page itself has put there is not put away by a press on the page's own button
  ['glass-chart.tsx', "(here.current || !(event.target as Element).closest?.(SLIDER))) close.current(null)", "(here.current || (!yours && !(event.target as Element).closest?.(SLIDER)))) close.current(null)"],
  ['glass-chart.tsx', "{ active: given, defaultActive = null, onActiveChange }: Active, stops", "{ active: given, defaultActive = null, onActiveChange, yours = given !== undefined }: Active & { /** What is read is the page's to say: it stays where that puts it. */ yours?: boolean }, stops"],
  ['glass-flow-diagram.tsx', "useReading(root, { active:", "useReading(root, { yours: ownActive !== undefined, active:"],
  ['glass-sankey-chart.tsx', "useReading(root, { active:", "useReading(root, { yours: ownActive !== undefined, active:"],
  ['glass-gantt-chart.tsx', "useReading(root, { active:", "useReading(root, { yours: ownActive !== undefined, active:"],
]
