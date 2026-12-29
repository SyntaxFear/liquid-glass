module.exports = [
  // A. Back to Top in a sheet, a dialog or a fixed panel: what scrolls behind it is not what goes by under it
  ['glass-back-to-top.tsx', `/** The outermost box that goes by under it: a table on the page that scrolls by itself is not the page. */
function boxOf(el: Element, from: Element | null) {
  let box: Element | null = null
  for (let at = from; at; at = at.parentElement) if (under(el, at)) box = at
  return box
}`, `/** What it stands in where that lies over the page: a sheet, a dialog, a panel of yours that is \`fixed\` and has a box under it. The page behind is not what goes by under it. */
function paneOf(el: Element) {
  let pane = el.closest('[role=dialog],[role=alertdialog]')
  const dialog = !!pane
  for (let at = el.parentElement; at; at = at.parentElement) if (getComputedStyle(at).position === 'fixed') pane = at
  return pane && (dialog || [...pane.querySelectorAll('*')].some((box) => under(el, box))) ? pane : null
}
/** The outermost box that goes by under it: a table on the page that scrolls by itself is not the page. */
function boxOf(el: Element, from: Element | null) {
  const pane = paneOf(el)
  let box: Element | null = null
  for (let at = from; at; at = at.parentElement) if ((!pane || pane.contains(at)) && under(el, at)) box = at
  return box
}`],
  // B. Cookie Consent: asked for in a dialog that was opened over it, it comes anew, on top of that
  ['glass-cookie-consent.tsx', "      <Dialog\n        open={open}", "      <Dialog\n        // (Asked for in a dialog that lies over it: it comes anew, on top.)\n        key={again}\n        open={open}"],
]
