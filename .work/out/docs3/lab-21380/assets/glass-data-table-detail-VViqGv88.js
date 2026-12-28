import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassDataTable } from "./glass-data-table-C417317P.js";
//#region src/docs/demos/glass-data-table-detail.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-data-table-detail.tsx";
var trips = [
	{
		id: "kazbek",
		trip: "Kazbek on foot",
		guide: "Nino Beridze",
		days: 3,
		price: 340,
		about: "By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.",
		meet: "07:30, Didube station"
	},
	{
		id: "kakheti",
		trip: "Wine in Kakheti",
		guide: "Sandro Kiknadze",
		days: 2,
		price: 190,
		about: "Three family cellars, a lunch at one of them, and a night in Sighnaghi over the Alazani valley.",
		meet: "09:00, Isani metro"
	},
	{
		id: "svaneti",
		trip: "Svaneti towers",
		guide: "Mariam Pirveli",
		days: 5,
		price: 620,
		about: "Mestia, the Chalaadi glacier and the towers of Ushguli, by minibus and on foot.",
		meet: "06:45, Tbilisi central station"
	},
	{
		id: "coast",
		trip: "Black Sea coast",
		guide: "Levan Abashidze",
		days: 4,
		price: 410,
		about: "Batumi, the botanical garden and the beaches to the south of it, with a day to do nothing.",
		meet: "08:00, Tbilisi central station"
	},
	{
		id: "vardzia",
		trip: "Caves of Vardzia",
		guide: "Nino Beridze",
		days: 1,
		price: 85,
		about: "The cave city and the fortress of Rabati, there and back in a long day.",
		meet: "07:00, Rustaveli 12"
	}
];
var columns = [
	{
		accessor: "trip",
		header: "Trip",
		sortable: true,
		cell: ({ trip }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "font-medium",
			children: trip
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 75
		}, void 0)
	},
	{
		accessor: "guide",
		header: "Guide",
		sortable: true
	},
	{
		accessor: "days",
		header: "Days",
		sortable: true,
		align: "end"
	},
	{
		accessor: "price",
		header: "Price",
		sortable: true,
		align: "end",
		cell: ({ price }) => `$${price}`
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[25rem] w-full max-w-2xl items-start",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDataTable, {
			"aria-label": "Trips",
			columns,
			data: trips,
			resizable: true,
			detail: ({ about, meet }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex max-w-md flex-col gap-1 ps-7 text-current/70",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-pretty",
					children: about
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: ["Meet at ", meet] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
