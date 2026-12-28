import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassBadge } from "./glass-badge-WmGnLJfy.js";
//#region src/docs/demos/glass-badge-inline.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-badge-inline.tsx";
var plans = [
	{
		name: "Starter",
		price: "$0",
		note: "One project, community support"
	},
	{
		name: "Team",
		price: "$24",
		note: "Unlimited projects, shared library",
		badge: "Popular"
	},
	{
		name: "Scale",
		price: "$96",
		note: "Audit log, SSO and priority support"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "flex w-full max-w-md flex-col gap-2",
		children: plans.map((plan) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			className: "relative flex items-center gap-4 rounded-2xl bg-white px-5 py-4 dark:bg-neutral-800",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-[17px] font-semibold tracking-tight text-neutral-900 dark:text-white",
						children: plan.name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 15
					}, this), plan.badge && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBadge, {
						className: "w-[72px] bg-violet-600",
						dotColor: "#c4b5fd",
						children: plan.badge
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 20,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "mt-0.5 block text-sm text-neutral-500 dark:text-neutral-400",
					children: plan.note
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "text-xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white",
				children: plan.price
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this)]
		}, plan.name, true, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
