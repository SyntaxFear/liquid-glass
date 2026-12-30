module.exports = [
  ['glass-wheel-picker.tsx', 'OFF_AROUND, SHAPED, hugs,', 'OFF_AROUND, SHAPED, givesWay, hugs,'],
  // Duration Picker (and Wheel Picker, whose box it is): in a row beside a sentence it keeps its width, and its words.
  ['glass-wheel-picker.tsx', 'relative isolate inline-flex min-w-0 justify-center select-none ${MANY}', 'relative isolate inline-flex min-w-0 shrink-0 ${givesWay(className)} justify-center select-none ${MANY}'],
  // Onboarding Checklist: a step with nothing to unfold.
  ['glass-onboarding-checklist.tsx', 'const more = step.description != null || step.action != null', "const more = [step.description, step.action].some((one) => one != null && one !== '' && typeof one !== 'boolean')"],
]
