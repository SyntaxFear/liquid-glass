import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as UserIcon } from "./UserIcon-Dn8J4ky2.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { t as GlassDataTable } from "./glass-data-table-C417317P.js";
import { n as applyFilters, t as GlassFilters } from "./glass-filters-DprphM1A.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Coins01Icon.js
var Coins01Icon = [
	["ellipse", {
		cx: "15.5",
		cy: "11",
		rx: "6.5",
		ry: "2",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M22 15.5C22 16.6046 19.0899 17.5 15.5 17.5C11.9101 17.5 9 16.6046 9 15.5",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M22 11V19.8C22 21.015 19.0899 22 15.5 22C11.9101 22 9 21.015 9 19.8V11",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "2"
	}],
	["ellipse", {
		cx: "8.5",
		cy: "4",
		rx: "6.5",
		ry: "2",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "3"
	}],
	["path", {
		d: "M6 11C4.10819 10.7698 2.36991 10.1745 2 9M6 16C4.10819 15.7698 2.36991 15.1745 2 14",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "4"
	}],
	["path", {
		d: "M6 21C4.10819 20.7698 2.36991 20.1745 2 19V4",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "5"
	}],
	["path", {
		d: "M15 6V4",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "6"
	}]
];
//#endregion
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Flag01Icon.js
var Flag01Icon = [["path", {
	d: "M5.0249 21C5.04385 19.2643 5.04366 17.5541 5.0366 15.9209M5.0366 15.9209C5.01301 10.4614 4.91276 5.86186 5.19475 4.04271C5.5611 1.67939 9.39301 3.82993 13.9703 5.59842L16.0328 6.48729C17.5508 7.1415 19.7187 8.30352 18.7662 9.66084C18.3738 10.22 17.56 10.8596 16.0575 11.567L5.0366 15.9209Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}]];
//#endregion
//#region src/docs/demos/glass-filters-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-filters-basic.tsx";
var customers = [
	"Ana Beridze",
	"Mateo Silva",
	"Yuki Tanaka",
	"Kwame Mensah",
	"Ingrid Dahl",
	"Farah Aziz",
	"Leilani Kahale",
	"Tomasz Nowak",
	"Chidi Okafor",
	"Lucía Ortega",
	"Giorgi Lomidze",
	"Mei Chen"
];
var orders = Array.from({ length: 34 }, (_, i) => ({
	id: String(4134 - i),
	customer: customers[i * 7 % customers.length],
	placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10),
	status: [
		"Paid",
		"Paid",
		"Due",
		"Paid",
		"Late"
	][i * 3 % 5],
	total: 24 + i * 137 % 860
}));
var TONE = {
	Paid: "green",
	Due: "orange",
	Late: "red"
};
var day = new Intl.DateTimeFormat("en", {
	day: "numeric",
	month: "short",
	timeZone: "UTC"
});
var columns = [
	{
		accessor: "customer",
		header: "Customer",
		sortable: true,
		cell: ({ customer }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "font-medium",
			children: customer
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 87
		}, void 0)
	},
	{
		accessor: "placed",
		header: "Placed",
		sortable: true,
		cell: ({ placed }) => day.format(new Date(placed))
	},
	{
		accessor: "status",
		header: "Status",
		sortable: true,
		cell: ({ status }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			size: "sm",
			tone: TONE[status],
			dot: true,
			children: status
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, void 0)
	},
	{
		accessor: "total",
		header: "Total",
		sortable: true,
		align: "end",
		cell: ({ total }) => `$${total}.00`
	}
];
var fields = [
	{
		id: "customer",
		label: "Customer",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UserIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 41,
			columnNumber: 46
		}, void 0)
	},
	{
		id: "status",
		label: "Status",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Flag01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 45,
			columnNumber: 11
		}, void 0),
		type: "options",
		options: [
			{
				value: "Paid",
				label: "Paid"
			},
			{
				value: "Due",
				label: "Due"
			},
			{
				value: "Late",
				label: "Late"
			}
		]
	},
	{
		id: "placed",
		label: "Placed",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Calendar03Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 53,
			columnNumber: 42
		}, void 0),
		type: "date"
	},
	{
		id: "total",
		label: "Total",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Coins01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 54,
			columnNumber: 40
		}, void 0),
		type: "number",
		format: {
			style: "currency",
			currency: "USD",
			maximumFractionDigits: 0
		}
	}
];
function Demo() {
	const [filters, setFilters] = (0, import_react.useState)([{
		field: "status",
		operator: "is",
		value: ["Due", "Late"]
	}]);
	const [match, setMatch] = (0, import_react.useState)("all");
	const shown = (0, import_react.useMemo)(() => applyFilters(orders, filters, fields, match), [filters, match]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[29rem] w-full max-w-2xl flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFilters, {
			fields,
			value: filters,
			onValueChange: setFilters,
			match,
			onMatchChange: setMatch,
			results: shown.length,
			total: orders.length
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 66,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDataTable, {
			"aria-label": "Orders",
			columns,
			data: shown,
			pageSize: 7,
			defaultSort: [{
				id: "placed",
				desc: true
			}],
			empty: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				title: "No order is like that"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 67,
				columnNumber: 139
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 67,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 65,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
