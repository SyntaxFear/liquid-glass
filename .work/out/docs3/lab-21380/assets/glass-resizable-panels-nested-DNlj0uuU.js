import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
import { n as GlassResizablePanel, r as GlassResizablePanels, t as GlassResizableHandle } from "./glass-resizable-panels-IvGPJa2C.js";
//#region src/docs/demos/glass-resizable-panels-nested.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-resizable-panels-nested.tsx";
var days = [
	{
		day: "Friday",
		plan: "Ferry at 09:10, lunch on the island"
	},
	{
		day: "Saturday",
		plan: "Market, then the old harbour"
	},
	{
		day: "Sunday",
		plan: "Nothing before eleven"
	},
	{
		day: "Monday",
		plan: "Bus to the airport at 14:30"
	}
];
var notes = [
	"Bring cash: the small boats take no cards.",
	"The bakery behind the mosque opens at six.",
	"Ask Elif for the key of the boathouse.",
	"Umbrella. It rained every June so far."
];
var heading = "text-[13px] font-medium opacity-70";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "h-96 w-full max-w-2xl text-sm leading-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanels, {
			storageKey: "trip-panels",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
					defaultSize: 34,
					minSize: 24,
					maxSize: 60,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
						"aria-label": "Days",
						className: "h-full rounded-s-[20px]",
						contentClassName: "flex flex-col gap-4 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: heading,
							children: "Days"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 23,
							columnNumber: 13
						}, this), days.map(({ day, plan }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "font-medium",
							children: day
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 26,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "opacity-70",
							children: plan
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 17
						}, this)] }, day, true, {
							fileName: _jsxFileName,
							lineNumber: 25,
							columnNumber: 15
						}, this))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizableHandle, { label: "Resize the days" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanels, {
					orientation: "vertical",
					storageKey: "trip-panels-side",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
							defaultSize: 56,
							minSize: 30,
							className: "relative rounded-se-[20px] bg-[#bfe0ea] dark:bg-[#23414d]",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
								role: "img",
								"aria-label": "A map of the islands",
								viewBox: "0 0 120 80",
								preserveAspectRatio: "xMidYMid slice",
								className: "size-full rounded-[inherit]",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
										className: "fill-[#e9e2c8] dark:fill-[#4a4a3a]",
										d: "M0 0h52c4 8-6 13-16 14S14 26 0 24zM70 34c8-6 24-4 26 4s-10 13-20 12-14-10-6-16zM24 52c6-4 16-2 17 4s-8 9-14 8-9-8-3-12z"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 38,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
										className: "fill-[#a9c48f] dark:fill-[#3c5a3a]",
										d: "M6 4h22c2 5-4 8-10 8S5 10 6 4zm72 32c5-2 11 0 11 4s-7 6-11 5-5-7 0-9z"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 39,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
										className: "fill-none stroke-[#1e6ef4] dark:stroke-[#7fb0ff]",
										strokeWidth: "1.200",
										strokeDasharray: "3 2.500",
										d: "M34 13c8 12 24 14 36 24M34 13c-6 14-8 26-2 38"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 40,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", {
										className: "fill-[#1e6ef4] dark:fill-[#7fb0ff]",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
												cx: "34",
												cy: "13",
												r: "2"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 42,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
												cx: "71",
												cy: "38",
												r: "2"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 43,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
												cx: "32",
												cy: "51",
												r: "2"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 44,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 41,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 37,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 35,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizableHandle, { label: "Resize the map" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
							minSize: 20,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
								"aria-label": "Notes",
								className: "h-full rounded-ee-[20px]",
								contentClassName: "flex flex-col gap-2 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
									className: heading,
									children: "Notes"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 51,
									columnNumber: 17
								}, this), notes.map((note) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: note }, note, false, {
									fileName: _jsxFileName,
									lineNumber: 53,
									columnNumber: 19
								}, this))]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 50,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 11
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
