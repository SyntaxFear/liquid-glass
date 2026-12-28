import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as GlassBreadcrumbItem, t as GlassBreadcrumb } from "./glass-breadcrumb-Cfy1iTtB.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Luggage01Icon.js
var Luggage01Icon = [
	["path", {
		d: "M9 6.5H15C17.8284 6.5 19.2426 6.5 20.1213 7.37868C21 8.25736 21 9.67157 21 12.5V15C21 17.8284 21 19.2426 20.1213 20.1213C19.2426 21 17.8284 21 15 21H9C6.17157 21 4.75736 21 3.87868 20.1213C3 19.2426 3 17.8284 3 15V12.5C3 9.67157 3 8.25736 3.87868 7.37868C4.75736 6.5 6.17157 6.5 9 6.5Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M9 6.5V6C9 4.58579 9 3.87868 9.43934 3.43934C9.87868 3 10.5858 3 12 3C13.4142 3 14.1213 3 14.5607 3.43934C15 3.87868 15 4.58579 15 6V6.5",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M7 6.5V21",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}],
	["path", {
		d: "M17 6.5V21",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "3"
	}]
];
//#endregion
//#region src/docs/demos/glass-breadcrumb-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-breadcrumb-basic.tsx";
var levels = [
	"Trips",
	"Georgia",
	"Kazbegi",
	"Hikes"
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[18rem] w-full max-w-lg flex-col justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBreadcrumb, { children: [levels.map((name, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBreadcrumbItem, {
				href: `#${name.toLowerCase()}`,
				icon: i === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Luggage01Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 16,
					columnNumber: 92
				}, this),
				children: name
			}, name, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 11
			}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBreadcrumbItem, { children: "Gergeti Church" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 9
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
				className: "mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white",
				children: "Gergeti Church"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-1.5 text-sm leading-6 text-pretty text-neutral-600 dark:text-neutral-400",
				children: "6 km there and back, 420 m up. Tamar and Kwame leave from the square at 8:30, before the clouds come in."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
