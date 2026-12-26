import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { a as GlassFieldLabel, i as GlassFieldHint, n as GlassFieldError, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { i as GlassDatePicker } from "./glass-date-picker-Bc-eQwFm.js";
//#region src/docs/demos/glass-date-picker-time.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-date-picker-time.tsx";
function Demo() {
	const [booked, setBooked] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
		className: "flex h-[36rem] w-80 max-w-full flex-col gap-4",
		onSubmit: (event) => {
			event.preventDefault();
			setBooked(String(new FormData(event.currentTarget).get("visit")));
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "visit",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Visit to the studio" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDatePicker, {
					required: true,
					withTime: true,
					defaultTime: "10:30",
					today: "2026-10-12",
					min: "2026-10-12T09:00",
					max: "2026-12-18T18:00",
					unavailable: { weekday: [0] },
					onValueChange: () => setBooked(""),
					className: "w-full"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, { children: "Monday to Saturday, until December 18." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "valueMissing",
					children: "Choose a day and a time."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "badInput",
					children: "Finish the date and the time."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "rangeUnderflow",
					children: "We open on October 12."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "rangeOverflow",
					children: "We close on December 18."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "customError",
					children: "We are shut on Sundays."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex justify-end",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				type: "submit",
				material: "tinted",
				className: "bg-[#0088ff] text-white dark:bg-[#0091ff]",
				children: booked ? "Booked" : "Book"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
