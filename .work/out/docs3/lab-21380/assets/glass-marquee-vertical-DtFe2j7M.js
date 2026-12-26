import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as QUIET, M as PLATE, d as FOCUS_INSIDE, y as INK } from "./glass-parts-DyUxHPok.js";
import { t as GlassMarquee } from "./glass-marquee-DTTH3eeN.js";
//#region src/docs/demos/glass-marquee-vertical.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-marquee-vertical.tsx";
var bookings = [
	{
		name: "Ines",
		place: "Harbour room",
		when: "12 June",
		color: "#0a84ff"
	},
	{
		name: "Davit",
		place: "Under the roof",
		when: "14 June",
		color: "#ff6b3d"
	},
	{
		name: "Mei",
		place: "Garden room",
		when: "14 June",
		color: "#30a46c"
	},
	{
		name: "Omar",
		place: "The corner",
		when: "19 June",
		color: "#8e4ec6"
	},
	{
		name: "Freya",
		place: "Old kitchen",
		when: "21 June",
		color: "#e5484d"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarquee, {
		orientation: "vertical",
		speed: 24,
		"aria-label": "Booked today",
		className: "h-80 w-72",
		contentClassName: "gap-2",
		children: bookings.map(({ name, place, when, color }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
			href: `#${name.toLowerCase()}`,
			onClick: (event) => event.preventDefault(),
			className: `flex items-center gap-3 rounded-[20px] p-3 text-sm leading-5 ${PLATE} ${INK} ${FOCUS_INSIDE}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "size-9 shrink-0 rounded-full",
				style: { background: color }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block font-medium",
					children: place
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `block ${QUIET}`,
					children: [
						name,
						", from ",
						when
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 11
			}, this)]
		}, name, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
