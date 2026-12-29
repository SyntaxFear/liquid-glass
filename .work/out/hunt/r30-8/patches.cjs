module.exports = [
  // B1: the code's box no longer hangs on the baseline of what is in its cells
  ['glass-otp-input.tsx', '} items-center [&_input]:forced', '} items-center align-middle [&_input]:forced'],
  // B2: in a fieldset that is off the panel dims once
  ['glass-icon-picker.tsx', 'in-[fieldset:disabled]:pointer-events-none in-[fieldset:disabled]:opacity-40', 'in-[fieldset:disabled]:pointer-events-none in-[fieldset:disabled]:opacity-40 in-[fieldset:disabled]:[&_:disabled]:opacity-100!'],
]
