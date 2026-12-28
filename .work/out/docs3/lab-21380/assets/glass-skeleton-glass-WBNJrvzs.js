import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSkeleton } from "./glass-skeleton-Ci6N_zrD.js";
//#region src/docs/demos/glass-skeleton-glass.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-skeleton-glass.tsx";
var facts = [
	{
		name: "Distance",
		value: "12.4 km",
		after: 1600
	},
	{
		name: "Climb",
		value: "840 m",
		after: 2600
	},
	{
		name: "Time",
		value: "5 h 20 min",
		after: 4e3
	}
];
function Demo() {
	const [passed, setPassed] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const timers = facts.map(({ after }) => setTimeout(() => setPassed(after), after));
		return () => timers.forEach(clearTimeout);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative grid w-full max-w-md place-items-center overflow-hidden rounded-3xl bg-[#174833] px-4 py-12",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute inset-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -top-8 -left-8 size-44 rounded-full bg-[#ffd60a]" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -right-6 bottom-6 size-52 rounded-full bg-[#0a5fd6]" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -bottom-4 left-16 h-14 w-40 rounded-t-full bg-[#f2f0e6]" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			className: "w-full max-w-72 p-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
				shape: "block",
				label: "Loading the map",
				className: "h-28 rounded-[12px]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
				className: "mt-4 flex flex-col gap-1.5 text-sm",
				children: facts.map(({ name, value, after }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
						className: "opacity-70",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
						className: "w-20 text-end font-semibold tabular-nums",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
							loading: passed < after,
							children: value
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 35,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 15
					}, this)]
				}, name, true, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
