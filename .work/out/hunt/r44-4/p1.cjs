module.exports = [
  ['glass-pressed.ts', "import { useCallback, useEffect, useRef, useState } from 'react'", "import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'"],
  ['glass-pressed.ts', '  shown.current = on\n', '  // (Once it is seen: a page that sets it in a transition draws it before that.)\n  useLayoutEffect(() => void (shown.current = on))\n'],
]
