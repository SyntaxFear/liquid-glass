const own = `value={value}
        defaultValue={defaultValue}`
module.exports = {
  'glass-input.tsx': [['onValueChange={(next, details) => {\n          onValueChange?.(next, details)', 'onValueChange={value !== undefined && !onValueChange ? undefined : (next, details) => {\n          onValueChange?.(next, details)']],
  'glass-password-input.tsx': [['onValueChange={(next, details) => {', 'onValueChange={value !== undefined && !onValueChange ? undefined : (next, details) => {']],
}
