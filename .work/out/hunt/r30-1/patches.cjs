module.exports = [
  ['glass-transfer-list.tsx', 'title={noMatchLabel(filters[which].trim())} className="m-auto" /> : empty', 'title={noMatchLabel(filters[which].trim())} className="m-auto py-0" /> : typeof empty === \'string\' ? <GlassEmptyState size="sm" title={empty} className="m-auto py-0" /> : empty'],
]
