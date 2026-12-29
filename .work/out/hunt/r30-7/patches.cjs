module.exports=[
 ['glass-masked-input.tsx',"import { tellForm, useReset } from './controls/shared'","import { flushSync } from 'react-dom'\n\nimport { tellForm, useReset } from './controls/shared'"],
 ['glass-masked-input.tsx',"    setOwn(next)\n    const say = outOf(next)","    // (Written at once: your handler may send the form.)\n    flushSync(() => setOwn(next))\n    const say = outOf(next)"],
]
