import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassMarker } from "./glass-marker-DSKW7aV5.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/docs/demos/glass-marker-sticky.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-marker-sticky.tsx";
var days = [
	{
		day: "Friday",
		walks: [
			"Mestia to Zhabeshi, 16 km",
			"Supper at Lali’s",
			"Zhabeshi to the lift, 3 km",
			"Last bus at 18:40"
		]
	},
	{
		day: "Saturday",
		walks: [
			"Over the pass to Adishi, 11 km",
			"The river: go before noon",
			"Tea at the tower",
			"Adishi to the glacier, 6 km"
		]
	},
	{
		day: "Sunday",
		walks: [
			"Down to Iprali, 18 km",
			"Lunch at the bridge",
			"Iprali to Ushguli, 12 km",
			"The jeep leaves at 17:00"
		]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-sm overflow-clip text-[15px] leading-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			"aria-label": "The walk",
			edges: "none",
			className: "h-72",
			contentClassName: "px-5 pb-4",
			children: days.map(({ day, walks }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				"aria-label": day,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarker, {
					sticky: true,
					className: "my-3",
					children: day
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: walks.map((walk) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: "flex h-12 items-center border-t border-current/15 first:border-0",
					children: walk
				}, walk, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 17
				}, this)) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 13
				}, this)]
			}, day, true, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
