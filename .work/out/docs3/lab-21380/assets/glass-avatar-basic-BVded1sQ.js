import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
//#region src/docs/demos/glass-avatar-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-avatar-basic.tsx";
/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
var portrait = (ground, hair, skin, shirt, cut) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`)}`;
var crew = [
	{
		name: "Ana Beridze",
		role: "Guide",
		status: "online",
		src: portrait("#f2c14e", "#3b2417", "#f1c9a5", "#2f6f8f", "M22 36c0-16 8-23 18-23s18 7 18 23v24H22z")
	},
	{
		name: "Kofi Mensah",
		role: "Driver",
		status: "away",
		src: portrait("#8ecae6", "#1d1613", "#8d5a3b", "#f4f1ea", "M25 34c0-13 6-19 15-19s15 6 15 19z")
	},
	{
		name: "Mateo Silva",
		role: "Cook",
		status: "busy"
	},
	{
		name: "Yuki Tanaka",
		role: "Photographer",
		status: "offline",
		src: portrait("#f28f79", "#17171c", "#f3d3b8", "#31323a", "M23 36c0-15 7-22 17-22s17 7 17 22v14H23z")
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "grid w-full max-w-md gap-x-6 gap-y-5 sm:grid-cols-2",
		children: crew.map(({ role, ...person }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				size: "lg",
				...person
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 text-sm leading-5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block truncate font-medium text-neutral-900 dark:text-white",
					children: person.name
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block text-neutral-600 dark:text-neutral-400",
					children: role
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 11
			}, this)]
		}, person.name, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
