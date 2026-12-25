import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as ArrowLeft02Icon } from "./ArrowLeft02Icon-CTnuhS_6.js";
import { t as ArrowRight02Icon } from "./ArrowRight02Icon-CjOG-QUH.js";
import { t as GlassListbox } from "./glass-listbox-DnQ1YnyE.js";
//#region src/docs/demos/glass-listbox-multiple.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-listbox-multiple.tsx";
var columns = [
	"Arrival",
	"Departure",
	"Driver",
	"Group size",
	"Guide",
	"Hotel",
	"Language",
	"Price",
	"Status"
].map((label) => ({
	value: label,
	label
}));
function Demo() {
	const [shown, setShown] = (0, import_react.useState)([
		"Arrival",
		"Guide",
		"Status"
	]);
	const [picked, setPicked] = (0, import_react.useState)([]);
	const inTable = picked.filter((c) => shown.includes(c));
	const outside = picked.filter((c) => !shown.includes(c));
	const pane = (label, own, chosen) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full min-w-0 flex-col gap-2 sm:flex-1",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "px-5 text-sm font-medium text-neutral-900 dark:text-white",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassListbox, {
			"aria-label": label,
			multiple: true,
			options: own,
			value: chosen,
			onValueChange: setPicked,
			className: "h-52 sm:h-72"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-lg flex-col items-center gap-3 sm:flex-row",
		children: [
			pane("Columns", columns.filter((c) => !shown.includes(c.value)), outside),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex gap-2 sm:flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					"aria-label": "Show in the table",
					disabled: !outside.length,
					onClick: () => setShown([...shown, ...outside]),
					className: "w-10 px-0!",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
						icon: ArrowRight02Icon,
						className: "max-sm:rotate-90 rtl:sm:-scale-x-100"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					"aria-label": "Take out of the table",
					disabled: !inTable.length,
					onClick: () => setShown(shown.filter((c) => !inTable.includes(c))),
					className: "w-10 px-0!",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
						icon: ArrowLeft02Icon,
						className: "max-sm:rotate-90 rtl:sm:-scale-x-100"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 7
			}, this),
			pane("In the table", columns.filter((c) => shown.includes(c.value)), inTable)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
