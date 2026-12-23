import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassKanban } from "./glass-kanban-Q7GwirZ3.js";
//#region src/docs/demos/glass-kanban-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-kanban-basic.tsx";
var columns = [
	{
		value: "todo",
		label: "To do"
	},
	{
		value: "doing",
		label: "Doing",
		limit: 2
	},
	{
		value: "done",
		label: "Done"
	}
];
var start = [
	{
		value: "ferry",
		label: "Book the ferry",
		description: "Friday, eight people, two bikes",
		column: "todo"
	},
	{
		value: "tents",
		label: "Borrow the big tent",
		description: "Kofi has one",
		column: "todo"
	},
	{
		value: "route",
		label: "Draw the route",
		description: "Not more than 20 km a day",
		column: "todo"
	},
	{
		value: "menu",
		label: "Menu for the first night",
		description: "Priya does not eat fish",
		column: "doing"
	},
	{
		value: "cabin",
		label: "Ask about the cabin",
		column: "doing"
	},
	{
		value: "days",
		label: "Agree on the days",
		description: "12 to 16 June",
		column: "done"
	}
];
function Demo() {
	const [cards, setCards] = (0, import_react.useState)(start);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-bleed": true,
		className: "w-full",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKanban, {
			"aria-label": "Trip to the island",
			columns,
			cards,
			onCardsChange: setCards,
			className: "h-[24rem]",
			listClassName: "px-6 sm:px-8"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
