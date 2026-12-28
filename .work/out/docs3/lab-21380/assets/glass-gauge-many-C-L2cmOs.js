import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassGauge } from "./glass-gauge-B3UhcwJt.js";
//#region src/docs/demos/glass-gauge-many.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-gauge-many.tsx";
var sensors = [
	{
		name: "Hall",
		charge: 88
	},
	{
		name: "Kitchen",
		charge: 64
	},
	{
		name: "Garden",
		charge: 23
	},
	{
		name: "Garage",
		charge: 7
	},
	{
		name: "Attic",
		charge: null
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "flex w-full max-w-lg flex-wrap justify-center gap-x-6 gap-y-5 p-6",
		children: sensors.map(({ name, charge }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassGauge, {
			size: "sm",
			tube: false,
			label: name,
			value: charge,
			format: { style: "percent" },
			emptyLabel: "Not heard from",
			zones: [
				{
					from: 0,
					label: "Change it",
					tone: "red"
				},
				{
					from: 15,
					label: "Low",
					tone: "orange"
				},
				{
					from: 30,
					label: "Good",
					tone: "green"
				}
			]
		}, name, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
