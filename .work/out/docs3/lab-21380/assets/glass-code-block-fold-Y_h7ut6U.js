import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCodeBlock } from "./glass-code-block-C3IA4XdB.js";
//#region src/docs/demos/glass-code-block-fold.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-code-block-fold.tsx";
var code = `
{
  "name": "tide",
  "version": "4.2.0",
  "description": "High and low water for every harbour that has a gauge, and a good guess for the ones that do not",
  "type": "module",
  "scripts": {
    "dev": "vite dev --port 4100",
    "build": "vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@tide/core": "4.2.0",
    "@tide/react": "4.2.0",
    "react": "^19.2.0"
  },
  "harbours": [
    { "name": "Lisbon", "gauge": true },
    { "name": "Batumi", "gauge": false }
  ]
}
`;
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[20rem] w-full max-w-md items-start",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
			title: "package.json",
			lang: "json",
			code,
			maxLines: 8,
			wrap: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 30,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
