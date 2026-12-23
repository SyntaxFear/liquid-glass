import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassToolbarButton } from "./glass-toolbar-BfX83A4S.js";
import { t as GlassActionBar } from "./glass-action-bar-B5WnKgp4.js";
import { t as Switch } from "./Switch-D6ZitBMy.js";
import { a as GlassFieldLabel, i as GlassFieldHint, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
//#region src/docs/demos/glass-action-bar-changes.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-action-bar-changes.tsx";
var SETTINGS = [
	{
		id: "arrivals",
		name: "Arrivals",
		about: "When somebody lands or checks in"
	},
	{
		id: "costs",
		name: "Costs",
		about: "When a payment is added or split"
	},
	{
		id: "plans",
		name: "Plans",
		about: "When a day of the trip changes"
	},
	{
		id: "digest",
		name: "Weekly letter",
		about: "Everything at once, on Sunday evening"
	}
];
var SAVED = {
	arrivals: true,
	costs: true,
	plans: false,
	digest: false
};
function Demo() {
	const [saved, setSaved] = (0, import_react.useState)(SAVED);
	const [now, setNow] = (0, import_react.useState)({
		...SAVED,
		plans: true
	});
	const changed = SETTINGS.filter(({ id }) => now[id] !== saved[id]).length;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-96 w-full max-w-md flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, { children: SETTINGS.map(({ id, name, about }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			orientation: "horizontal",
			name: id,
			className: "border-b border-current/15 px-5 py-3 last:border-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: name }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, { children: about }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Switch, {
					label: "",
					checked: now[id],
					onChange: (on) => setNow({
						...now,
						[id]: on
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this)
			]
		}, id, true, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 11
		}, this)) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassActionBar, {
			count: changed,
			selectedLabel: (n) => n === 1 ? "1 change" : `${n} changes`,
			size: "md",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
				label: "Put back",
				onSelect: () => setNow(saved)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
				priority: 1,
				label: "Save",
				onSelect: () => setSaved(now)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 34,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
