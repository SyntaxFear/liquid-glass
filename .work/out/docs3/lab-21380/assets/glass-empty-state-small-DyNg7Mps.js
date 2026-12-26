import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassInput } from "./glass-input-DF8dWODo.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassEmptyStateAction, t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
//#region src/docs/demos/glass-empty-state-small.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-empty-state-small.tsx";
var people = [
	"Ana Beridze",
	"Mateo Silva",
	"Ngozi Adeyemi",
	"Yuki Tanaka"
];
function Demo() {
	const [text, setText] = (0, import_react.useState)("Omar");
	const found = people.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xs flex-col gap-3 text-neutral-900 dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
			value: text,
			onValueChange: setText,
			placeholder: "Find a guest",
			"aria-label": "Find a guest",
			className: "w-full"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "flex h-49 flex-col px-4 text-sm",
			children: found.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: found.map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-12 items-center border-b border-current/15 font-medium last:border-0",
				children: name
			}, name, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 15
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				kind: "search",
				className: "flex-1",
				title: `Nobody is called ${text}`,
				actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyStateAction, {
					variant: "quiet",
					onClick: () => setText(""),
					children: "Show everybody"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 115
				}, this),
				children: "Only the guests of this trip are here."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
