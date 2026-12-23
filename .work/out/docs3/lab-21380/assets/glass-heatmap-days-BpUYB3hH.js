import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { n as GlassHeatmapDays } from "./glass-heatmap-BTnX5qDD.js";
//#region src/docs/demos/glass-heatmap-days.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-heatmap-days.tsx";
/** Kilometres on foot, on the days there were any: more in summer, and at the weekend. */
var walks = Array.from({ length: 730 }, (_, i) => {
	const date = new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10);
	const season = 5 + 4 * Math.sin((i - 100) / 365 * 2 * Math.PI);
	const luck = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
	return {
		date,
		value: luck < .3 ? 0 : Math.round(season * luck * (i % 7 > 4 ? 2 : 1) * 10) / 10
	};
}).filter(({ value }) => value > 0);
function Demo() {
	const [year, setYear] = (0, import_react.useState)("2026");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-2xl flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
				className: "text-[17px] leading-6 font-semibold",
				children: "Walks"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
				"aria-label": "Year",
				size: "sm",
				value: year,
				onValueChange: setYear,
				options: [{
					value: "2025",
					label: "2025"
				}, {
					value: "2026",
					label: "2026"
				}]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHeatmapDays, {
			"aria-label": `Walks in ${year}`,
			tone: "green",
			data: walks,
			from: `${year}-01-01`,
			to: `${year}-12-31`,
			missing: 0,
			format: {
				style: "unit",
				unit: "kilometer"
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
