import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Building03Icon } from "./Building03Icon-C9Qp5HlF.js";
import { t as Coffee01Icon } from "./Coffee01Icon-BzIbkJM6.js";
import { t as FerryBoatIcon } from "./FerryBoatIcon-BrgzpoMF.js";
import { t as Restaurant01Icon } from "./Restaurant01Icon-C9KttC0m.js";
import { t as Sun03Icon } from "./Sun03Icon-CpHOqlo-.js";
import { t as Train01Icon } from "./Train01Icon-Ci2zf92v.js";
import { i as GlassSortableList } from "./glass-sortable-list-CjEZJ4-I.js";
//#region src/docs/demos/glass-sortable-list-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sortable-list-basic.tsx";
var day = [
	{
		value: "cafe",
		label: "Café on the square",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Coffee01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 55
		}, void 0),
		trailing: "30 min"
	},
	{
		value: "tram",
		label: "Tram 28",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Train01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 44
		}, void 0),
		trailing: "25 min"
	},
	{
		value: "tiles",
		label: "Tile museum",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Building03Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 49
		}, void 0),
		trailing: "1 h"
	},
	{
		value: "market",
		label: "Fish market",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Restaurant01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 11,
			columnNumber: 50
		}, void 0),
		trailing: "45 min"
	},
	{
		value: "ferry",
		label: "Ferry to Cacilhas",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: FerryBoatIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 12,
			columnNumber: 55
		}, void 0),
		trailing: "20 min"
	},
	{
		value: "sunset",
		label: "Sunset at the pier",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Sun03Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 57
		}, void 0),
		trailing: "1 h"
	}
];
function Demo() {
	const [stops, setStops] = (0, import_react.useState)(day);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableList, {
		"aria-label": "Stops of the day",
		items: stops,
		onItemsChange: setStops,
		className: "max-w-80"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
