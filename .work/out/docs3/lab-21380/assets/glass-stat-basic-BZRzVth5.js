import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassSparkline } from "./glass-chart-CcsIE59f.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { n as GlassStatGroup, t as GlassStat } from "./glass-stat-CKB5z2j2.js";
//#region src/docs/demos/glass-stat-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-stat-basic.tsx";
var euros = {
	style: "currency",
	currency: "EUR",
	maximumFractionDigits: 0
};
var spans = {
	week: {
		nights: 214,
		nightsBy: .06,
		income: 18420,
		incomeBy: .112,
		off: 9,
		offBy: .5,
		line: [
			22,
			31,
			28,
			35,
			30,
			41,
			27
		]
	},
	month: {
		nights: 962,
		nightsBy: .124,
		income: 80310,
		incomeBy: .087,
		off: 31,
		offBy: -.08,
		line: [
			180,
			205,
			198,
			240,
			232,
			268
		]
	},
	year: {
		nights: 9870,
		nightsBy: .21,
		income: 812600,
		incomeBy: .264,
		off: 402,
		offBy: -.115,
		line: [
			410,
			520,
			760,
			1080,
			1240,
			980,
			1310,
			1420
		]
	}
};
function Demo() {
	const [span, setSpan] = (0, import_react.useState)("month");
	const now = spans[span];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xl flex-col items-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatGroup, {
			"aria-label": `This ${span}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
					label: "Nights booked",
					value: now.nights,
					change: now.nightsBy,
					note: `from last ${span}`,
					chart: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSparkline, {
						data: now.line,
						className: "h-7 w-14"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 117
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
					label: "Income",
					value: now.income,
					format: euros,
					change: now.incomeBy,
					note: `from last ${span}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
					label: "Cancelled",
					value: now.off,
					change: now.offBy,
					goodWhen: "down",
					note: `from last ${span}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
			"aria-label": "Span",
			value: span,
			onValueChange: setSpan,
			options: [
				{
					value: "week",
					label: "Week"
				},
				{
					value: "month",
					label: "Month"
				},
				{
					value: "year",
					label: "Year"
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
