import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassChipGroup, t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
//#region src/docs/demos/glass-chip-removable.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chip-removable.tsx";
var people = [
	"Ana Beridze",
	"Kofi Mensah",
	"Yuki Tanaka",
	"Mateo Silva",
	"Priya Nair",
	"Omar Haddad"
];
function Demo() {
	const [invited, setInvited] = (0, import_react.useState)(people);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-sm flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: ["Invited, ", invited.length]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "sm",
				onClick: () => setInvited(people),
				disabled: invited.length === people.length,
				children: "Reset"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChipGroup, {
			"aria-label": "Invited",
			className: "min-h-[100px] content-start",
			children: invited.map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
					size: "xs",
					name,
					"aria-hidden": true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 39
				}, this),
				onRemove: () => setInvited((was) => was.filter((other) => other !== name)),
				children: name
			}, name, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
