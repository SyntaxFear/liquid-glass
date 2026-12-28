import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { c as GlassTableRow, i as GlassTableCell, n as GlassTableBody, o as GlassTableHead, s as GlassTableHeader, t as GlassTable } from "./glass-table-0vjKdus_.js";
import { t as GlassNativeSelect } from "./glass-native-select-DlENNbKZ.js";
//#region src/docs/demos/glass-native-select-rows.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-native-select-rows.tsx";
var roles = [
	{
		value: "owner",
		label: "Owner"
	},
	{
		value: "editor",
		label: "Can edit"
	},
	{
		value: "viewer",
		label: "Can view"
	},
	{
		value: "guest",
		label: "Guest"
	}
];
var team = [
	{
		name: "Nino Kapanadze",
		role: "owner"
	},
	{
		name: "Kwame Mensah",
		role: "editor"
	},
	{
		name: "Yuki Tanaka",
		role: "editor"
	},
	{
		name: "Lucía Ortega",
		role: "viewer"
	},
	{
		name: "Tomasz Nowak",
		role: "guest"
	}
];
function Demo() {
	const [chosen, setChosen] = (0, import_react.useState)({});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTable, {
		className: "max-w-lg",
		"aria-label": "People on this board",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHeader, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Name" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
			numeric: true,
			children: "Role"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableBody, { children: team.map(({ name, role }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "flex items-center gap-2.5 font-medium",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name,
				size: "sm",
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 17
			}, this), name]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 15
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 13
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
			numeric: true,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNativeSelect, {
				variant: "soft",
				size: "sm",
				"aria-label": `Role of ${name}`,
				options: role === "owner" ? roles : roles.slice(1),
				value: chosen[name] ?? role,
				onValueChange: (next) => setChosen({
					...chosen,
					[name]: next
				}),
				disabled: role === "owner"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 15
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 43,
			columnNumber: 13
		}, this)] }, name, true, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 11
		}, this)) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 34,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
