import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassBadge } from "./glass-badge-WmGnLJfy.js";
//#region src/docs/demos/glass-badge-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-badge-basic.tsx";
function Demo() {
	const [month, setMonth] = (0, import_react.useState)("November");
	(0, import_react.useEffect)(() => {
		setMonth(new Intl.DateTimeFormat("en", { month: "long" }).format(/* @__PURE__ */ new Date()));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "font-display text-2xl text-neutral-950 dark:text-white",
				children: month
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",
				children: "Sliders, switches and checkboxes, now in liquid glass."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBadge, {
				className: "absolute -top-2.5 -right-2.5 bg-orange-600",
				children: "New"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
