// B1: the focus of a refused form does not go into a list's hidden field (not `aria-hidden`: Signature Pad's passes the focus on)
module.exports = [['glass-form.tsx', "textarea, select, button", "textarea:not([data-slot=listbox-form-input]), select, button"]]
