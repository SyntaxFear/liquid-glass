import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassInput } from "./glass-input-DF8dWODo.js";
import { i as GlassStepperPrevious, n as GlassStepperNext, r as GlassStepperPanel, t as GlassStepper } from "./glass-stepper-CzTz1l5L.js";
//#region src/docs/demos/glass-stepper-vertical.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-stepper-vertical.tsx";
var steps = [
	{
		value: "name",
		label: "Name the team",
		description: "It can be changed later"
	},
	{
		value: "people",
		label: "Invite people",
		description: "They get an email"
	},
	{
		value: "start",
		label: "First project"
	}
];
function Demo() {
	const [name, setName] = (0, import_react.useState)("");
	const [missing, setMissing] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[23rem] w-full max-w-sm flex-col",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepper, {
			"aria-label": "New team",
			orientation: "vertical",
			steps: steps.map((step) => ({
				...step,
				error: step.value === "name" && missing
			})),
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperPanel, {
					value: "name",
					className: "flex flex-col items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
						"aria-label": "Team name",
						placeholder: "Studio Amara",
						className: "w-full",
						value: name,
						onValueChange: (next) => {
							setName(next);
							setMissing(false);
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 21,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperNext, {
						size: "sm",
						onClick: () => {
							setMissing(!name.trim());
							return !!name.trim();
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperPanel, {
					value: "people",
					className: "flex flex-col items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
						"aria-label": "Email",
						type: "email",
						placeholder: "yuki@example.com",
						className: "w-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperPrevious, { size: "sm" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 42,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperNext, {
							size: "sm",
							children: "Invite"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperPanel, {
					value: "start",
					className: "flex flex-col items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-sm leading-5 text-neutral-600 dark:text-neutral-400",
						children: [name.trim() || "The team", " is ready. Start with an empty project, or bring one along."]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 47,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperPrevious, { size: "sm" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 48,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
