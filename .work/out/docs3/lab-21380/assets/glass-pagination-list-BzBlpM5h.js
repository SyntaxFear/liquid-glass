import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassPagination } from "./glass-pagination-QqhsG2RA.js";
//#region src/docs/demos/glass-pagination-list.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-pagination-list.tsx";
var names = [
	"Amara Obi",
	"Mateo Ruiz",
	"Yuki Tanaka",
	"Tamar Beridze",
	"Kwame Mensah",
	"Ingrid Dahl",
	"Farah Aziz",
	"Leilani Kahale"
];
var SIZE = 4;
var TOTAL = 118;
var order = (i) => ({
	id: 4118 - i,
	name: names[i * 5 % names.length],
	total: 24 + i * 37 % 180
});
function Demo() {
	const [page, setPage] = (0, import_react.useState)(12);
	const from = (page - 1) * SIZE;
	const orders = Array.from({ length: Math.min(SIZE, TOTAL - from) }, (_, i) => order(from + i));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-lg flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "h-[177px] text-sm",
			children: orders.map(({ id, name, total }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-11 items-center gap-4 border-b border-current/15 px-4 last:border-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "w-12 tabular-nums opacity-70",
						children: id
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0 flex-1 truncate font-medium",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "tabular-nums",
						children: [
							"$",
							total,
							".00"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 15
					}, this)
				]
			}, id, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPagination, {
			total: TOTAL,
			pageSize: SIZE,
			page,
			getHref: (to) => `?orders=${to}`,
			onPageChange: (to, { event }) => {
				event?.preventDefault();
				setPage(to);
			},
			"aria-label": "Orders"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
