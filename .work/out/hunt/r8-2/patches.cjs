module.exports = [
  ['controls/RadioGroup.tsx', "import { focusRing, useSyncedState", "import { focusRing, tellForm, useSyncedState"],
  ['controls/RadioGroup.tsx', "onValueChange={(next) => next !== null && setSelected(next)}", "onValueChange={(next) => {\n          if (next === null) return\n          setSelected(next)\n          // (UI SDK tells the form through the radio that was chosen before, and from none there is none.)\n          if (!options.some((option) => option.value === selected)) tellForm(root.current?.querySelector('input'), 'input', 'change')\n        }}"],
  ['glass-choice-card.tsx', "import { useRadioCap } from './controls/RadioGroup'", "import { useRadioCap } from './controls/RadioGroup'\nimport { tellForm } from './controls/shared'"],
  ['glass-choice-card.tsx', "    'data-choice-group': '',", "    'data-choice-group': '',\n    // (From none UI SDK tells the form nothing: it does so through the card that was chosen before.)\n    ...(!multiple && rest.value === null && { onValueChange: (next: never) => (rest.onValueChange?.(next), tellForm(group.current?.querySelector('input'), 'input', 'change')) }),"],
]
