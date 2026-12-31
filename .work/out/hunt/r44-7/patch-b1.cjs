module.exports = [
  ['glass-parts.tsx', "useRef({ all: [] as T[], turn: 0, value, prompt: false })", "useRef({ all: [] as T[], turn: 0, value, prompt: false, hasty: undefined as T | undefined, late: false })"],
  ['glass-parts.tsx', "if (said && !t.all.length) t.prompt = true", "// (Taken for a refusal, and here a moment later: this one answers in its own time.)\n      if (value === t.hasty) t.late = true\n      t.prompt = !t.late && (t.prompt || (said && !t.all.length))"],
  ['glass-parts.tsx', "if (t.prompt && said && !moved) return back()", "if (t.prompt && said && !moved) {\n      t.hasty = t.all.at(-1)\n      return back()\n    }"],
]
