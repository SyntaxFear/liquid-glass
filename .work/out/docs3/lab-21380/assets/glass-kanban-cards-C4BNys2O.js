import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassKanban } from "./glass-kanban-Q7GwirZ3.js";
//#region src/docs/demos/glass-kanban-cards.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-kanban-cards.tsx";
var rooms = [
	{
		value: "later",
		label: "For tomorrow"
	},
	{
		value: "new",
		label: "New"
	},
	{
		value: "kitchen",
		label: "In the kitchen",
		limit: 3
	},
	{
		value: "ready",
		label: "Ready"
	}
];
var start = [
	{
		value: "418",
		label: "Order 418",
		column: "new",
		what: "Two margheritas, one salad",
		who: "Yuki Tanaka",
		due: "12:40"
	},
	{
		value: "419",
		label: "Order 419",
		column: "new",
		what: "Lasagne for six",
		who: "Omar Haddad",
		due: "13:15",
		note: "No nuts"
	},
	{
		value: "415",
		label: "Order 415",
		column: "kitchen",
		what: "Four soups of the day",
		who: "Ana Beridze",
		due: "12:25",
		late: true
	},
	{
		value: "416",
		label: "Order 416",
		column: "kitchen",
		what: "One calzone",
		who: "Kofi Mensah",
		due: "12:30"
	},
	{
		value: "412",
		label: "Order 412",
		column: "ready",
		what: "Tiramisu, eight pieces",
		who: "Mateo Silva",
		due: "12:10"
	},
	{
		value: "421",
		label: "Order 421",
		column: "later",
		what: "Bread and olives",
		who: "Priya Nair",
		due: "9:00"
	}
];
function Demo() {
	const [orders, setOrders] = (0, import_react.useState)(start);
	const next = 1 + Math.max(...orders.map(({ value }) => Number(value)));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-bleed": true,
		className: "w-full",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKanban, {
			"aria-label": "Orders at noon",
			defaultColumns: rooms,
			defaultCollapsed: ["later"],
			cards: orders,
			onCardsChange: setOrders,
			onAdd: (column) => setOrders([...orders, {
				value: String(next),
				label: `Order ${next}`,
				column,
				what: "Soup and bread",
				who: "Leilani Kahale",
				due: "13:30"
			}]),
			addLabel: "Add an order to",
			renderCard: ({ label, what, who, due, note, late }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col gap-2 p-3.5 text-sm leading-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-semibold",
							children: label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 40,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `text-[13px] tabular-nums ${late ? "font-medium text-red-700 dark:text-red-300" : "text-neutral-600 dark:text-neutral-400"}`,
							children: due
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 41,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: what }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex h-6 items-center gap-2 text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
								size: "xs",
								name: who,
								"aria-hidden": true
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 45,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "min-w-0 truncate text-neutral-600 dark:text-neutral-400",
								children: who
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 46,
								columnNumber: 15
							}, this),
							note && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
								size: "sm",
								tone: "orange",
								className: "ms-auto",
								children: note
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 48,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 11
			}, this),
			className: "h-[27rem]",
			listClassName: "px-6 sm:px-8"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
