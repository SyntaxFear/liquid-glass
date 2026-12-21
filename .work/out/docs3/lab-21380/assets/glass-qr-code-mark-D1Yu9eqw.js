import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Bicycle01Icon } from "./Bicycle01Icon-C4DeZ1Va.js";
import { t as Coffee01Icon } from "./Coffee01Icon-BzIbkJM6.js";
import { t as GlassQrCode } from "./glass-qr-code-S0EdbMWd.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/SailboatIcon.js
var SailboatIcon = [
	["path", {
		d: "M19.0399 17.5L5.34775 17.5C5.0326 17.5 4.87502 17.5 4.74573 17.5341C4.39488 17.6265 4.12084 17.8961 4.02683 18.2412C3.99219 18.3683 3.99219 18.5233 3.99219 18.8333C3.99219 19.4533 3.99219 19.7633 4.06147 20.0176C4.24949 20.7078 4.79758 21.2469 5.49927 21.4319C5.75784 21.5 6.07301 21.5 6.70332 21.5L16.2696 21.5C18.0167 21.5 19.5396 20.3305 19.9633 18.6633C20.1135 18.0724 19.6591 17.5 19.0399 17.5Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M13.0193 14.5L9.10925 14.5C6.8356 14.5 5.69878 14.5 5.2013 13.7364C4.70383 12.9728 5.14107 11.899 6.01555 9.75131L7.41201 6.32171C8.4133 3.86261 8.91394 2.63306 9.87891 2.50963C10.8439 2.38619 11.6249 3.4518 13.1869 5.58303L15.7005 9.01262C17.4554 11.407 18.3328 12.6041 17.8697 13.5521C17.4065 14.5 15.9441 14.5 13.0193 14.5Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M9.99219 17.5L9.99219 3",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region src/docs/demos/glass-qr-code-mark.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-qr-code-mark.tsx";
var places = [
	{
		name: "Morning Room",
		link: "https://tide.app/morning-room",
		icon: Coffee01Icon,
		color: "#7c2d12",
		background: "#ffedd5"
	},
	{
		name: "Two Wheels",
		link: "https://tide.app/two-wheels",
		icon: Bicycle01Icon,
		color: "#166534"
	},
	{
		name: "Harbour Boats",
		link: "https://tide.app/harbour-boats",
		icon: SailboatIcon,
		color: "#60a5fa"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "flex flex-wrap items-start justify-center gap-6 text-center text-neutral-900 dark:text-white",
		children: places.map(({ name, link, icon, color, background }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassQrCode, {
			value: link,
			color,
			background,
			mark: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
				icon,
				strokeWidth: 2
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 81
			}, this),
			label: `QR code for ${name}`,
			className: "w-40"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "mt-3 text-sm font-medium",
			children: name
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 11
		}, this)] }, name, true, {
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
