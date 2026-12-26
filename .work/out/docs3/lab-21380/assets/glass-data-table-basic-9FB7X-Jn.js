import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { t as GlassDataTable } from "./glass-data-table-C417317P.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/MailSend02Icon.js
var MailSend02Icon = [
	["path", {
		d: "M21.9998 12.9995C22 12.8379 22 12.6713 22 12.4995V8.49951C22 5.67108 22 4.25687 21.1213 3.37819C20.2426 2.49951 18.8284 2.49951 16 2.49951H8C5.17157 2.49951 3.75736 2.49951 2.87868 3.37819C2 4.25687 2 5.67108 2 8.49951V12.4995C2 15.3279 2 16.7422 2.87868 17.6208C3.75736 18.4995 5.17157 18.4995 8 18.4995H11.7031",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M6 6.99951L10.9923 10.2317C11.615 10.5949 12.385 10.5949 13.0077 10.2317L18 6.99951",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M19.5 15.4995L20.4235 16.3782C21.4745 17.3782 22 17.8782 22 18.4995C22 19.1208 21.4745 19.6208 20.4235 20.6208L19.5 21.4995M15 18.4995H21.5",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region src/docs/demos/glass-data-table-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-data-table-basic.tsx";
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
var start = Array.from({ length: 34 }, (_, i) => ({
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
			lineNumber: 24,
			columnNumber: 87
		}, void 0)
	},
	{
		accessor: "id",
		header: "Order",
		sortable: true,
		hideable: true
	},
	{
		accessor: "placed",
		header: "Placed",
		sortable: true,
		hideable: true,
		cell: ({ placed }) => day.format(new Date(placed))
	},
	{
		accessor: "status",
		header: "Status",
		sortable: true,
		hideable: true,
		cell: ({ status }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			size: "sm",
			tone: TONE[status],
			dot: true,
			children: status
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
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
function Demo() {
	const [orders, setOrders] = (0, import_react.useState)(start);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[29rem] w-full max-w-2xl items-start",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDataTable, {
			"aria-label": "Orders",
			columns,
			data: orders,
			filterable: true,
			selectable: true,
			pageSize: 7,
			defaultSort: [{
				id: "placed",
				desc: true
			}],
			selectionActions: (selected, clear) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
				reveal: "Remind",
				className: "sm:[--glass-open:1]",
				onClick: clear,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: MailSend02Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 59,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 58,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
				reveal: "Delete",
				className: "sm:[--glass-open:1]",
				onClick: () => {
					setOrders(orders.filter(({ id }) => !selected.includes(id)));
					clear();
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 69,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 61,
				columnNumber: 13
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 47,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
