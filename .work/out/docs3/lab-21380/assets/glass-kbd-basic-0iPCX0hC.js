import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassKbd } from "./glass-kbd-BgZvBAUZ.js";
//#region src/docs/demos/glass-kbd-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-kbd-basic.tsx";
var shortcuts = [
	{
		does: "Search the trip",
		keys: "mod+k"
	},
	{
		does: "Add a stop",
		keys: "shift+a"
	},
	{
		does: "Undo",
		keys: "mod+z"
	},
	{
		does: "Mark as visited",
		keys: "enter"
	},
	{
		does: "The day before",
		keys: "left"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-72 px-4 text-sm",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: shortcuts.map(({ does, keys }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			className: "flex h-11 items-center justify-between border-b border-current/15 last:border-0",
			children: [does, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKbd, {
				keys,
				listen: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 13
			}, this)]
		}, keys, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 11
		}, this)) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
