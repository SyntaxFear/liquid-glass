import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { n as applyFilters, t as GlassFilters } from "./glass-filters-DprphM1A.js";
//#region src/docs/demos/glass-filters-views.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-filters-views.tsx";
var tasks = [
	{
		name: "Book the ferry to Naxos",
		owner: "Mateo",
		hours: 1,
		done: true
	},
	{
		name: "Compare the four hostels",
		owner: "Amara",
		hours: 3,
		done: false
	},
	{
		name: "Renew two passports",
		owner: "Yuki",
		hours: 6,
		done: false
	},
	{
		name: "Ask Lena about the boat",
		owner: "Amara",
		hours: 1,
		done: false
	},
	{
		name: "Pack the first aid kit",
		owner: "Mateo",
		hours: 2,
		done: false
	}
];
var fields = [
	{
		id: "name",
		label: "Task"
	},
	{
		id: "owner",
		label: "Owner",
		type: "options",
		options: [
			"Amara",
			"Mateo",
			"Yuki"
		].map((name) => ({
			value: name,
			label: name
		}))
	},
	{
		id: "hours",
		label: "Hours",
		type: "number",
		format: {
			style: "unit",
			unit: "hour"
		}
	},
	{
		id: "done",
		label: "Done",
		type: "boolean"
	}
];
var views = {
	all: [],
	open: [{
		field: "done",
		operator: "is",
		value: false
	}],
	amara: [{
		field: "owner",
		operator: "is",
		value: ["Amara"]
	}, {
		field: "hours",
		operator: "under",
		value: 3
	}]
};
var names = Object.keys(views);
function Demo() {
	const [filters, setFilters] = (0, import_react.useState)(views.open);
	const shown = applyFilters(tasks, filters, fields);
	const view = names.find((name) => JSON.stringify(views[name]) === JSON.stringify(filters)) ?? null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[26rem] w-full max-w-lg flex-col items-start gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
				"aria-label": "View",
				value: view,
				onValueChange: (name) => setFilters(views[name]),
				options: [
					{
						value: "all",
						label: "All"
					},
					{
						value: "open",
						label: "Open"
					},
					{
						value: "amara",
						label: "Amara, short"
					}
				]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFilters, {
				fields,
				value: filters,
				onValueChange: setFilters,
				results: shown.length
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 53,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
				className: "w-full px-4 text-[15px]",
				children: [shown.length === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
					size: "sm",
					kind: "search",
					title: "No task fits"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 32
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "divide-y divide-current/15",
					children: shown.map(({ name, owner, hours, done }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
						className: "flex min-h-11 items-center justify-between gap-4 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: done ? "line-through opacity-70" : "",
							children: name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "shrink-0 text-sm tabular-nums opacity-70",
							children: [
								owner,
								", ",
								hours,
								" h"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 15
						}, this)]
					}, name, true, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 56,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 54,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 42,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
