import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassDataTable } from "./glass-data-table-C417317P.js";
//#region src/docs/demos/glass-data-table-server.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-data-table-server.tsx";
var stations = [
	[
		"Mestia",
		"Georgia",
		1500
	],
	[
		"Gudauri",
		"Georgia",
		2196
	],
	[
		"Zermatt",
		"Switzerland",
		1608
	],
	[
		"Cusco",
		"Peru",
		3399
	],
	[
		"Leh",
		"India",
		3500
	],
	[
		"Bergen",
		"Norway",
		12
	],
	[
		"Oaxaca",
		"Mexico",
		1555
	],
	[
		"Nairobi",
		"Kenya",
		1795
	],
	[
		"Kyoto",
		"Japan",
		50
	],
	[
		"Lisbon",
		"Portugal",
		45
	],
	[
		"Batumi",
		"Georgia",
		10
	],
	[
		"Reykjavík",
		"Iceland",
		25
	],
	[
		"Quito",
		"Ecuador",
		2850
	],
	[
		"Zakopane",
		"Poland",
		838
	],
	[
		"Lagos",
		"Nigeria",
		41
	],
	[
		"Tromsø",
		"Norway",
		10
	]
].map(([station, country, height], i) => ({
	id: station,
	station,
	country,
	height,
	high: 31 - Math.round(height / 180) - i % 4 * 2
}));
var SIZE = 5;
/** What a server does: it looks, sorts and cuts, and takes a while. */
var ask = ({ sort: [by], filter, page }) => new Promise((answer) => {
	const found = stations.filter(({ station, country }) => `${station} ${country}`.toLowerCase().includes(filter.trim().toLowerCase()));
	if (by) found.sort((a, b) => (a[by.id] < b[by.id] ? -1 : 1) * (by.desc ? -1 : 1));
	setTimeout(() => answer({
		rows: found.slice((page - 1) * SIZE, page * SIZE),
		total: found.length
	}), 900);
});
var columns = [
	{
		accessor: "station",
		header: "Station",
		sortable: true,
		cell: ({ station }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "font-medium",
			children: station
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 84
		}, void 0)
	},
	{
		accessor: "country",
		header: "Country",
		sortable: true
	},
	{
		accessor: "height",
		header: "Height",
		sortable: true,
		align: "end",
		cell: ({ height }) => `${height} m`
	},
	{
		accessor: "high",
		header: "High",
		sortable: true,
		align: "end",
		cell: ({ high }) => `${high} °C`
	}
];
function Demo() {
	const [query, setQuery] = (0, import_react.useState)({
		sort: [],
		filter: "",
		page: 1
	});
	const [answer, setAnswer] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let late = false;
		ask(query).then((result) => late || setAnswer({
			to: query,
			...result
		}));
		return () => {
			late = true;
		};
	}, [query]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[23rem] w-full max-w-2xl items-start",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDataTable, {
			"aria-label": "Weather stations",
			columns,
			data: answer?.rows ?? [],
			total: answer?.total,
			loading: answer?.to !== query,
			manual: true,
			filterable: true,
			stack: true,
			pageSize: SIZE,
			sort: query.sort,
			onSortChange: (sort) => setQuery((before) => ({
				...before,
				sort
			})),
			filter: query.filter,
			onFilterChange: (filter) => setQuery((before) => ({
				...before,
				filter
			})),
			page: query.page,
			onPageChange: (page) => setQuery((before) => ({
				...before,
				page
			}))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 47,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 46,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
