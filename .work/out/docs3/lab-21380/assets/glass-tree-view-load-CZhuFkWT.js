import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassTreeView } from "./glass-tree-view-D9IJ1QwJ.js";
//#region src/docs/demos/glass-tree-view-load.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tree-view-load.tsx";
var offices = [
	{
		value: "lagos",
		label: "Lagos",
		trailing: "Two teams",
		children: []
	},
	{
		value: "osaka",
		label: "Osaka",
		trailing: "One team",
		children: []
	},
	{
		value: "tbilisi",
		label: "Tbilisi",
		trailing: "New",
		children: []
	}
];
var people = {
	lagos: ["Design", "Support"],
	osaka: ["Hardware"],
	tbilisi: [],
	Design: ["Amara Okafor", "Tunde Bello"],
	Support: ["Ngozi Eze"],
	Hardware: ["Haruto Sato", "Yui Mori"]
};
function Demo() {
	const failed = (0, import_react.useRef)(false);
	const load = async (value) => {
		await new Promise((resolve) => setTimeout(resolve, 1e3));
		if (value === "osaka" && !failed.current) {
			failed.current = true;
			throw new Error("Offline");
		}
		return people[value].map((label) => ({
			value: label,
			label,
			...people[label] && { children: [] }
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTreeView, {
		"aria-label": "Offices",
		items: offices,
		loadChildren: load,
		empty: "Nobody yet",
		size: "md",
		className: "h-88 w-72"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
