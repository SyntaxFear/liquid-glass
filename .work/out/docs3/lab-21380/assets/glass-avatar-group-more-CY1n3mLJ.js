import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassAvatarGroup } from "./glass-avatar-group-giFc6ILg.js";
//#region src/docs/demos/glass-avatar-group-more.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-avatar-group-more.tsx";
var team = [
	"João Costa",
	"Ivan Petrov",
	"Amara Okafor",
	"Zofia Nowak",
	"Mei Chen",
	"Kofi Mensah",
	"Omar Haddad",
	"Lena Fischer"
];
var places = [
	"North Coast",
	"Old Town",
	"River Camp"
];
function Demo() {
	const [all, setAll] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatarGroup, {
			max: all ? void 0 : 3,
			onMoreClick: () => setAll(true),
			"aria-label": "Editors",
			children: team.map((name, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name,
				status: i < 2 ? "online" : void 0
			}, name, false, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-10 rounded-3xl bg-[#ffd60a] px-8 py-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatarGroup, {
				size: "lg",
				shape: "rounded",
				"aria-label": "Places",
				children: places.map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, { name }, name, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatarGroup, {
				size: "sm",
				spread: false,
				"aria-label": "Drivers",
				children: team.slice(3).map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, { name }, name, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
