module.exports = [
  ['glass-date-range-picker.tsx', `  useReset(root, given !== undefined && defaultValue === undefined ? null : () => {
    fields.forEach((field, end) => ends[end] || field.clear())
    change(defaultValue ?? null)`, `  useReset(root, () => {
    fields.forEach((field, end) => ends[end] || field.clear())
    // (A range that is yours stays; one date typed beside it goes.)
    if (given !== undefined && defaultValue === undefined) setTyped(NONE)
    else change(defaultValue ?? null)`],
  ['glass-date-picker.tsx', `  useReset(root, given !== undefined && defaultValue === undefined ? null : () => {
    // (With no date, what was half typed goes.)
    if (!value) field.clear()
    if (value === first) return`, `  useReset(root, () => {
    // (With no date, what was half typed goes.)
    if (!value) field.clear()
    if (value === first || (given !== undefined && defaultValue === undefined)) return`],
  ['glass-time-picker.tsx', `  useReset(root, given !== undefined && defaultValue === undefined ? null : () => {
    // (With no time, what was half typed goes.)
    if (!value) field.clear()
    if (value !== first) setValue(first)`, `  useReset(root, () => {
    // (With no time, what was half typed goes.)
    if (!value) field.clear()
    if (value !== first && (given === undefined || defaultValue !== undefined)) setValue(first)`],
]
