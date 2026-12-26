import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as Switch } from "./Switch-D6ZitBMy.js";
import { a as GlassFieldLabel, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { n as GlassCombobox } from "./glass-combobox-Dbpg-BIA.js";
//#region src/docs/demos/glass-combobox-async.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-combobox-async.tsx";
var people = [
	{
		id: "ana",
		name: "Ana Beridze",
		role: "Guide, Kakheti"
	},
	{
		id: "diego",
		name: "Diego Morales",
		role: "Driver"
	},
	{
		id: "lena",
		name: "Lena Fischer",
		role: "Bookings"
	},
	{
		id: "mei",
		name: "Mei Chen",
		role: "Guide, Svaneti"
	},
	{
		id: "omar",
		name: "Omar Haddad",
		role: "Accounts"
	},
	{
		id: "priya",
		name: "Priya Nair",
		role: "Bookings"
	},
	{
		id: "tariq",
		name: "Tariq Aziz",
		role: "Driver"
	}
];
/** Stands in for your server: it takes a moment, and can be out of reach. */
function findPeople(query, signal, online) {
	return new Promise((resolve, reject) => {
		const timer = setTimeout(() => online ? resolve(people.filter((p) => `${p.name} ${p.role}`.toLowerCase().includes(query.toLowerCase()))) : reject(/* @__PURE__ */ new Error("offline")), 700);
		signal.addEventListener("abort", () => clearTimeout(timer));
	});
}
function Demo() {
	const [online, setOnline] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[30rem] w-72 max-w-full flex-col gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Switch, {
			label: "Connection",
			checked: online,
			onChange: setOnline
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "contact",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Who to ask" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCombobox, {
				placeholder: "Search the team",
				loadOptions: async (query, signal) => {
					return (await findPeople(query, signal, online)).map((p) => ({
						value: p.id,
						label: p.name,
						description: p.role,
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
							size: "sm",
							name: p.name,
							"aria-hidden": true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 39,
							columnNumber: 95
						}, this)
					}));
				},
				empty: "Nobody by that name",
				errorLabel: "No connection",
				className: "w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
