const D=__dirname+'/'
module.exports = async ({ open }) => {
  for (const id of ['glass-button-props','glass-button-group-basic','glass-button-group-split','glass-action-button-basic','glass-copy-button-basic','glass-copy-button-places','glass-alert-basic','glass-alert-tones','glass-collapsible-basic','glass-collapsible-read-more','glass-accordion-basic','glass-accordion-tiles','glass-code-block-basic','glass-code-block-fold','glass-code-block-tabs','glass-typography-basic','glass-kbd-basic','glass-separator-list','glass-slide-to-confirm-mirror','glass-card-widgets']) {
    const p = await open(id, { theme: 'dark', nogl: true, width: 640, height: 560 }); await p.screenshot({ path: D+'d-'+id+'.png' }); await p.context().close() }
}
