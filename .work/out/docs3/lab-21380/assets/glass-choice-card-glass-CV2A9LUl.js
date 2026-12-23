import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassChoiceCard, r as GlassChoiceCardGroup } from "./glass-choice-card-CYTxGDIj.js";
//#region src/docs/demos/glass-choice-card-glass.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-choice-card-glass.tsx";
var walks = [{
	value: "dawn",
	title: "At dawn",
	trailing: "05:40",
	description: "Cold, and nobody else on the path."
}, {
	value: "dusk",
	title: "At dusk",
	trailing: "19:20",
	description: "Warm stones, and a lamp for the way back."
}];
function Demo() {
	const [walk, setWalk] = (0, import_react.useState)("dawn");
	const at = (value) => `absolute size-24 rounded-full transition-opacity duration-150 ${walk === value ? "" : "opacity-0"}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[26rem] w-full max-w-xl items-end overflow-hidden rounded-3xl bg-orange-200 p-5 dark:bg-indigo-950",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute inset-0 -z-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `top-16 left-12 bg-amber-50 dark:bg-orange-100 ${at("dawn")}` }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `top-20 right-14 bg-orange-500 dark:bg-orange-600 ${at("dusk")}` }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -right-16 -bottom-40 size-[28rem] rounded-full bg-lime-600 dark:bg-lime-950" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -bottom-56 -left-28 size-[30rem] rounded-full bg-emerald-700 dark:bg-emerald-950" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute right-24 bottom-52 h-12 w-3 rounded-full bg-emerald-900 dark:bg-emerald-800" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute right-16 bottom-48 h-16 w-4 rounded-full bg-emerald-900 dark:bg-emerald-800" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCardGroup, {
			"aria-label": "When to walk",
			variant: "glass",
			value: walk,
			onValueChange: setWalk,
			children: walks.map((one) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCard, { ...one }, one.value, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
