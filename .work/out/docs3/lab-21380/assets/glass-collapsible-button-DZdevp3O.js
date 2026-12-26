import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as FerryBoatIcon } from "./FerryBoatIcon-BrgzpoMF.js";
import { n as GlassCollapsibleContent, r as GlassCollapsibleTrigger, t as GlassCollapsible } from "./glass-collapsible-BhK0caA1.js";
//#region src/docs/demos/glass-collapsible-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-collapsible-button.tsx";
var boats = [
	{
		at: "09:10",
		to: "Capri"
	},
	{
		at: "10:40",
		to: "Ischia"
	},
	{
		at: "12:05",
		to: "Capri"
	},
	{
		at: "14:30",
		to: "Procida"
	},
	{
		at: "17:15",
		to: "Sorrento"
	}
];
var Boat = ({ at, to }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
	className: "flex h-11 items-center gap-3 px-3.5",
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
			icon: FerryBoatIcon,
			size: 18,
			className: "opacity-60"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "font-medium",
			children: to
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "ms-auto text-neutral-600 tabular-nums dark:text-neutral-400",
			children: at
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 17,
	columnNumber: 3
}, void 0);
function Demo() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsible, {
		open,
		onOpenChange: setOpen,
		className: "flex h-72 w-full max-w-sm flex-col text-sm text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: boats.slice(0, 2).map((boat) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Boat, { ...boat }, boat.at, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 44
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleContent, {
				className: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: boats.slice(2).map((boat) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Boat, { ...boat }, boat.at, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 43
				}, this)) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					className: "mt-3 self-center",
					children: open ? "Fewer boats" : "All of today"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
