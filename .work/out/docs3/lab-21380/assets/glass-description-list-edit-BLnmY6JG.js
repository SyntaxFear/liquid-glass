import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { i as GlassAlertAction } from "./glass-alert-ZK55O8LC.js";
import "./glass-item-Rmg1cnYV.js";
import { n as GlassDescriptionList, t as GlassDescriptionItem } from "./glass-description-list-Bah2qcKH.js";
import { t as GlassEditableText } from "./glass-editable-text-5o8FCqru.js";
//#region src/docs/demos/glass-description-list-edit.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-description-list-edit.tsx";
/** Stands in for a request to your server. */
var save = () => new Promise((done) => setTimeout(done, 700));
function Demo() {
	const [plan, setPlan] = (0, import_react.useState)("Solo");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#f3d9c4] px-4 dark:bg-[#3a2a20]",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "absolute -top-16 -left-12 -z-10 size-64 rounded-full bg-[#e8836b] dark:bg-[#6a3529]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "absolute -right-10 -bottom-24 -z-10 size-72 rounded-full bg-[#6a8fd0] dark:bg-[#2f4677]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
				className: "w-full max-w-md px-5 py-1.5",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionList, {
					variant: "bare",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
							label: "Name",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEditableText, {
								label: "Name",
								defaultValue: "Yuki Tanaka",
								required: true,
								onSave: save
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 22,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 21,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
							label: "Town",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEditableText, {
								label: "Town",
								placeholder: "Add a town",
								onSave: save
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 25,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 24,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
							label: "Plan",
							action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, {
								onClick: () => setPlan(plan === "Solo" ? "Family" : "Solo"),
								children: "Change"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 27,
								columnNumber: 54
							}, this),
							children: plan
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
							label: "With us since",
							children: "March 2024"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
