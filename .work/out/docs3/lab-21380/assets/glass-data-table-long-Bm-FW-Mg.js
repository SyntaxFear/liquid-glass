import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { t as GlassDataTable } from "./glass-data-table-C417317P.js";
//#region src/docs/demos/glass-data-table-long.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-data-table-long.tsx";
var farms = [
	"La Palma",
	"Gedeb",
	"Finca Luna",
	"Kiambu Hill",
	"Santa Rosa",
	"Aricha",
	"Monte Verde"
];
var countries = [
	"Colombia",
	"Ethiopia",
	"Guatemala",
	"Kenya",
	"Peru",
	"Rwanda"
];
var months = [
	"Jan",
	"Feb",
	"Mar",
	"Oct",
	"Nov",
	"Dec"
];
var beans = Array.from({ length: 100 }, (_, i) => ({
	id: String(i),
	lot: `Lot ${200 + i * 37 % 100}`,
	farm: farms[i * 3 % farms.length],
	country: countries[i * 5 % countries.length],
	height: 1100 + i * 71 % 1e3,
	picked: months[i * 7 % months.length],
	bags: 4 + i * 13 % 60,
	score: 80 + i * 11 % 100 / 10,
	price: 4 + i * 17 % 90 / 10
}));
var columns = [
	{
		accessor: "lot",
		header: "Lot",
		sortable: true,
		cell: ({ lot }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "font-medium",
			children: lot
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 72
		}, void 0)
	},
	{
		accessor: "farm",
		header: "Farm",
		sortable: true,
		hideable: true
	},
	{
		accessor: "country",
		header: "Country",
		sortable: true,
		hideable: true
	},
	{
		accessor: "height",
		header: "Height",
		sortable: true,
		hideable: true,
		align: "end",
		cell: ({ height }) => `${height} m`
	},
	{
		accessor: "picked",
		header: "Picked",
		sortable: (a, b) => months.indexOf(a.picked) - months.indexOf(b.picked),
		hideable: true
	},
	{
		accessor: "bags",
		header: "Bags",
		sortable: true,
		hideable: true,
		align: "end"
	},
	{
		accessor: "score",
		header: "Score",
		sortable: true,
		hideable: true,
		align: "end",
		cell: ({ score }) => score.toFixed(1)
	},
	{
		accessor: "price",
		header: "Price",
		sortable: true,
		align: "end",
		cell: ({ price }) => `$${price.toFixed(2)}`
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDataTable, {
		"aria-label": "Coffee lots",
		columns,
		data: beans,
		stickyHeader: true,
		stickyColumn: true,
		density: "compact",
		filterable: true,
		selectable: true,
		selectionActions: (_, clear) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
			onClick: clear,
			children: "Order samples"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 39
		}, this),
		className: "max-h-[28rem] max-w-2xl"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 37,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
