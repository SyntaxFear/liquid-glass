const DEP = "dependencies: ['@ui-sdk/core', '@ui-sdk/react'],"
module.exports = [
  ['../../docs/content.ts', "entries: [liquid('glass-tree-table.tsx')],\n    dependencies: [],", `entries: [liquid('glass-tree-table.tsx')],\n    ${DEP}`],
  ['../../docs/content.ts', "entries: [liquid('glass-json-viewer.tsx')],\n    dependencies: [],", `entries: [liquid('glass-json-viewer.tsx')],\n    ${DEP}`],
  ['glass-tree-table.tsx', '// No packages. Under reduced motion', '// Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion'],
]
