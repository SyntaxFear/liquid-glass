import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { a as GlassDialogFooter, i as GlassDialogDescription, n as GlassDialogClose, r as GlassDialogContent, s as GlassDialogTitle, t as GlassDialog } from "./glass-dialog-BFibqQsu.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { t as GlassDataTable } from "./glass-data-table-C417317P.js";
//#region src/docs/demos/glass-data-table-ask.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-data-table-ask.tsx";
var guests = [
	"Ana Beridze",
	"Mateo Silva",
	"Yuki Tanaka",
	"Kwame Mensah",
	"Ingrid Dahl",
	"Farah Aziz",
	"Tomasz Nowak",
	"Mei Chen"
];
var start = Array.from({ length: 22 }, (_, i) => ({
	id: String(310 + i),
	guest: guests[i * 5 % guests.length],
	room: `Room ${1 + i * 7 % 12}`,
	nights: 1 + i * 3 % 6,
	status: [
		"Paid",
		"Due",
		"Paid",
		"Late"
	][i % 4]
}));
var TONE = {
	Paid: "green",
	Due: "orange",
	Late: "red"
};
var columns = [
	{
		accessor: "guest",
		header: "Guest",
		sortable: true,
		cell: ({ guest }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "font-medium",
			children: guest
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 78
		}, void 0)
	},
	{
		accessor: "room",
		header: "Room",
		sortable: true
	},
	{
		accessor: "nights",
		header: "Nights",
		sortable: true,
		align: "end"
	},
	{
		accessor: "status",
		header: "Status",
		cell: ({ status }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			size: "sm",
			tone: TONE[status],
			dot: true,
			children: status
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, void 0)
	}
];
function Demo() {
	const [bookings, setBookings] = (0, import_react.useState)(start);
	const [view, setView] = (0, import_react.useState)("All");
	const [page, setPage] = (0, import_react.useState)(1);
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [asks, setAsks] = (0, import_react.useState)(false);
	const many = selected.length === 1 ? "1 booking" : `${selected.length} bookings`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[29rem] w-full max-w-2xl flex-col items-start gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
				"aria-label": "Bookings",
				size: "sm",
				value: view,
				onValueChange: (next) => {
					setView(next);
					setPage(1);
					setSelected([]);
				},
				options: [
					"All",
					"Paid",
					"Due",
					"Late"
				].map((value) => ({
					value,
					label: value
				}))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDataTable, {
				"aria-label": "Bookings",
				columns,
				data: view === "All" ? bookings : bookings.filter(({ status }) => status === view),
				pageSize: 6,
				page,
				onPageChange: setPage,
				selectable: true,
				selected,
				onSelectedChange: setSelected,
				selectionActions: () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
					onClick: () => setAsks(true),
					children: "Delete"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 72,
					columnNumber: 33
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 62,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialog, {
				alert: true,
				open: asks,
				onOpenChange: setAsks,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogTitle, { children: [
						"Delete ",
						many,
						"?"
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 76,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogDescription, { children: "The guests are not told. This cannot be undone." }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 77,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogClose, { children: "Cancel" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 79,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogClose, {
						variant: "solid",
						onClick: () => {
							setBookings(bookings.filter(({ id }) => !selected.includes(id)));
							setSelected([]);
						},
						children: "Delete"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 80,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 78,
						columnNumber: 11
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 75,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 74,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 50,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
