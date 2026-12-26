module.exports = [
  ['glass-message-scroller.tsx', 'if (isWithEnd() && !coming', 'if (el !== messages.at(-1) && isWithEnd() && !coming'],
  ['glass-date-reel.tsx', "useState<{ mode: GlassDateReelMode; ctl: typeof ctl; left?: string | null }>({ mode, ctl })", "useState<{ mode: GlassDateReelMode; ctl: typeof ctl; left?: string | null; time?: string }>({ mode, ctl })"],
  ['glass-date-reel.tsx', "if (was.mode !== mode || was.ctl !== ctl) setWas({ mode, ctl, left: value === undefined && was.mode !== mode && was.mode !== 'time' && mode !== 'time' ? was.ctl.getValue() : undefined })",
   "if (was.mode !== mode || was.ctl !== ctl) {\n    // (A day alone has no hour: the one it had is kept for when it is asked for again.)\n    const had = was.ctl.getValue(), time = had?.slice(10) || was.time\n    setWas({ mode, ctl, time, left: value === undefined && was.mode !== mode && was.mode !== 'time' && mode !== 'time' ? had && mode === 'datetime' ? had.slice(0, 10) + (time ?? '') : had : undefined })\n  }"],
]
