import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Home01Icon } from "./Home01Icon-CcjiKnda.js";
import { t as LibraryIcon } from "./LibraryIcon-CVFjXAm6.js";
import { t as Search01Icon } from "./Search01Icon-D1CiSBc5.js";
import { t as GlassBadge } from "./glass-badge-WmGnLJfy.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ShoppingBag01Icon.js
var ShoppingBag01Icon = [["path", {
	d: "M3.32352 13.0113C3.6739 10.009 4.18586 7.75784 4.66063 6.15851C5.04994 4.84711 5.24459 4.19141 6.04283 3.5957C6.84107 3 7.65697 3 9.28876 3H14.7113C16.3431 3 17.159 3 17.9572 3.5957C18.7554 4.19141 18.9501 4.84711 19.3394 6.15851C19.8142 7.75784 20.3261 10.009 20.6765 13.0113C21.0895 16.5497 21.2959 18.3189 20.1027 19.6594C18.9095 21 16.9758 21 13.1084 21H10.8916C7.02422 21 5.09052 21 3.89731 19.6594C2.70411 18.3189 2.91058 16.5497 3.32352 13.0113Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M9 7C9 8.65685 10.3431 10 12 10C13.6569 10 15 8.65685 15 7",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-badge-dock.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-badge-dock.tsx";
var items = [
	{
		label: "Home",
		icon: Home01Icon,
		active: true
	},
	{
		label: "Search",
		icon: Search01Icon
	},
	{
		label: "Library",
		icon: LibraryIcon
	},
	{
		label: "Store",
		icon: ShoppingBag01Icon,
		badge: "New"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
		"aria-label": "Dock",
		className: "flex items-center gap-1.5 rounded-full bg-white p-2 dark:bg-neutral-800",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			"aria-label": item.label,
			className: `relative flex size-14 items-center justify-center rounded-full ${item.active ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "text-neutral-500 dark:text-neutral-400"}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
				icon: item.icon,
				className: "size-6"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this), item.badge && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBadge, {
				className: "absolute -top-3 left-8 bg-orange-500",
				dotColor: "#fff7ed",
				children: item.badge
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 13
			}, this)]
		}, item.label, true, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
