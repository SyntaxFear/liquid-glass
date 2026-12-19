import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassListbox } from "./glass-listbox-DnQ1YnyE.js";
//#region src/docs/demos/glass-listbox-glass.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-listbox-glass.tsx";
var stops = [
	{
		value: "pier",
		label: "Pier 7",
		description: "Every 15 min",
		trailing: "4 min",
		at: "top-[12%] left-[92%]"
	},
	{
		value: "market",
		label: "Fish market",
		description: "Every 15 min",
		trailing: "9 min",
		at: "top-[calc(42%+6px)] left-[91%]"
	},
	{
		value: "bridge",
		label: "Old bridge",
		description: "Every 30 min",
		trailing: "16 min",
		at: "top-[78%] left-[calc(58%+6px)]"
	},
	{
		value: "park",
		label: "Botanic park",
		description: "Weekends",
		trailing: "25 min",
		at: "top-[90%] left-[24%]"
	}
];
function Demo() {
	const [stop, setStop] = (0, import_react.useState)("market");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate h-[26rem] w-full max-w-xl overflow-hidden rounded-3xl bg-sky-200 dark:bg-sky-950",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute inset-0 -z-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -top-10 -left-10 h-64 w-72 rounded-[64px] bg-lime-100 dark:bg-emerald-950" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-1/2 left-10 h-72 w-80 rounded-[72px] bg-lime-100 dark:bg-emerald-950" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-0 left-[58%] h-full w-3 bg-neutral-50 dark:bg-sky-900" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-[42%] left-0 h-3 w-full bg-neutral-50 dark:bg-sky-900" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-16 left-20 size-24 rounded-full bg-orange-300 dark:bg-orange-800" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-72 left-32 h-10 w-40 rounded-2xl bg-rose-300 dark:bg-rose-900" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				stops.map(({ value, at }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute size-5 -translate-1/2 rounded-full border-4 border-white transition-colors duration-150 ${at} ${value === stop ? "bg-[#1e6ef4]" : "bg-neutral-500"}` }, value, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 11
				}, this))
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassListbox, {
			"aria-label": "Stops",
			variant: "glass",
			options: stops,
			value: stop,
			onValueChange: setStop,
			className: "absolute top-6 left-6 w-64"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
