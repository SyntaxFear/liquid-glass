const fs = require('fs'), line = fs.readFileSync('/home/user/liquid-glass/src/components/liquid-glass/glass-hotspot.tsx', 'utf8').split('\n').find((l) => l.endsWith("from 'react'"))
module.exports = [
  // B1 Hotspot: a card that the page opens brings its point into the window, once, as it opens.
  ['glass-hotspot.tsx', "  const place = useRef<HTMLDivElement>(null)\n", "  const place = useRef<HTMLDivElement>(null)\n  // (Opened by something else on the page, its picture may be out of sight.)\n  const was = useRef(open)\n  useEffect(() => {\n    const at = open && !was.current && place.current?.getBoundingClientRect()\n    was.current = open\n    if (at && (at.bottom < 0 || at.top > innerHeight)) place.current?.scrollIntoView({ block: 'center' })\n  }, [open])\n"],
  ...(/\buseEffect\b/.test(line) ? [] : [['glass-hotspot.tsx', line, line.replace('{ ', '{ useEffect, ')]]),
]
