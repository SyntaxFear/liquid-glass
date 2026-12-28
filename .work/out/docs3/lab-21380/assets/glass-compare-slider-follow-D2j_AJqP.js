import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCompareSlider } from "./glass-compare-slider-C902au12.js";
//#region src/docs/demos/glass-compare-slider-follow.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-compare-slider-follow.tsx";
var days = [
	{
		day: "Mon",
		from: 12,
		to: 19
	},
	{
		day: "Tue",
		from: 11,
		to: 21
	},
	{
		day: "Wed",
		from: 14,
		to: 24
	},
	{
		day: "Thu",
		from: 13,
		to: 18
	}
];
/** One page, in two sets of colours. */
function Page({ dark = false }) {
	const ink = dark ? "bg-[#1c1d20] text-white" : "bg-white text-neutral-900";
	const quiet = dark ? "text-neutral-400" : "text-neutral-600";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex h-full flex-col gap-5 p-6 sm:p-8 ${ink}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-end justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-[17px] leading-6 font-semibold",
				children: "Tbilisi"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: `text-sm ${quiet}`,
				children: "Clear until the evening"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-4xl font-semibold tabular-nums",
				children: "19°"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-col gap-3",
			children: days.map(({ day, from, to }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "w-9 font-medium",
						children: day
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 27,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `w-7 text-end tabular-nums ${quiet}`,
						children: [from, "°"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `relative h-1.5 flex-1 rounded-full ${dark ? "bg-white/12" : "bg-black/8"}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `absolute inset-y-0 rounded-full ${dark ? "bg-[#ff9230]" : "bg-[#ff8d28]"}`,
							style: {
								left: `${(from - 8) * 5}%`,
								right: `${(28 - to) * 5}%`
							}
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "w-7 tabular-nums",
						children: [to, "°"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 13
					}, this)
				]
			}, day, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCompareSlider, {
		follow: true,
		before: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 43,
			columnNumber: 45
		}, this),
		after: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, { dark: true }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 43,
			columnNumber: 62
		}, this),
		beforeLabel: "Light",
		afterLabel: "Dark",
		label: "Light and dark",
		className: "h-80 max-w-md"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 43,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
