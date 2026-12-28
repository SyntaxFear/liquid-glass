import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassCodeBlock } from "./glass-code-block-C3IA4XdB.js";
import { n as applyFilters, t as GlassFilters } from "./glass-filters-DprphM1A.js";
//#region src/docs/demos/glass-filters-fields.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-filters-fields.tsx";
var guests = [
	{
		name: "Ana Beridze",
		from: "Tbilisi",
		arrives: "2026-12-27",
		nights: 3
	},
	{
		name: "Kofi Mensah",
		from: "Accra",
		arrives: "2026-12-28",
		nights: 7
	},
	{
		name: "Priya Nair",
		from: "Kochi",
		arrives: "2026-12-30",
		nights: 2
	},
	{
		name: "Omar Haddad",
		from: "Amman",
		arrives: "2027-01-02",
		nights: 5
	}
];
var fields = [
	{
		id: "name",
		label: "Guest",
		type: "options",
		options: guests.map(({ name }) => ({
			value: name,
			label: name,
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				size: "xs",
				name,
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 119
			}, void 0)
		}))
	},
	{
		id: "from",
		label: "From",
		type: "options",
		operators: ["is", "is-not"],
		options: [
			"Accra",
			"Amman",
			"Bogotá",
			"Kochi",
			"Lagos",
			"Lisbon",
			"Osaka",
			"Porto",
			"Tbilisi",
			"Zürich"
		].map((city) => ({
			value: city,
			label: city
		}))
	},
	{
		id: "leaves",
		label: "Leaves",
		type: "date",
		operators: [
			"before",
			"after",
			"between"
		],
		accessor: ({ arrives, nights }) => new Date(Date.parse(arrives) + nights * 864e5)
	},
	{
		id: "nights",
		label: "Stays",
		type: "number",
		operators: ["over"],
		format: {
			style: "unit",
			unit: "day",
			unitDisplay: "long"
		}
	}
];
function Demo() {
	const [filters, setFilters] = (0, import_react.useState)([{
		field: "leaves",
		operator: "after",
		value: "2026-12-31"
	}]);
	const shown = applyFilters(guests, filters, fields);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[28rem] w-full max-w-lg flex-col gap-4 text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFilters, {
				fields,
				value: filters,
				onValueChange: setFilters,
				results: shown.length,
				total: guests.length
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-[15px] leading-6",
				children: shown.map(({ name }) => name).join(", ") || "Nobody"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
				size: "sm",
				lang: "json",
				label: "What you are given",
				code: filters.map((filter) => JSON.stringify(filter)).join("\n") || "[]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
