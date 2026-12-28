import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as FieldLabel, o as FieldLegend, r as FieldDescription, s as FieldSet, t as Field } from "./field-uSuf9HCA.js";
import { F as QUIET, Ot as still, S as LABEL, a as EASE, bt as ownWidth, y as INK } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassInputError } from "./glass-input-DF8dWODo.js";
//#region src/components/liquid-glass/glass-field.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-field.tsx";
var GlassFieldFormContext = (0, import_react.createContext)(null);
/** Whether the field shows a message of the form's: it then stands alone. */
var Told = (0, import_react.createContext)(false);
var Horizontal = (0, import_react.createContext)(false);
var LAYOUT = {
	vertical: "[:where(&)]:content-start grid-cols-[minmax(0,1fr)] [&>*+*]:mt-2 [&>[data-slot=field-label]+[data-slot=field-description]]:mt-0",
	horizontal: "grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 [&>*]:col-start-2 [&>*]:row-start-1 [&>:is([data-slot=field-label],[data-slot=field-description])]:col-start-1 [&>[data-slot=field-description]]:row-start-2 has-[>[data-slot=field-description]]:[&>:not([data-slot=field-label])]:row-end-3 has-[>[data-slot=field-description]]:[&>[data-slot=field-label]]:self-end [&>[data-slot=field-description]]:self-start"
};
/** As wide as what it stands in, unless you say how wide. */
var fieldWidth = (className) => ownWidth(className) ? "" : "w-full";
/** The words over a field of glass line up with the text in it; over a control with no body they begin where it does. */
var INSET = "group-has-[[data-glass-host]]/field:px-4";
function GlassField({ children, orientation = "vertical", name, invalid, className = "", onInput, ...rest }) {
	const form = (0, import_react.useContext)(GlassFieldFormContext);
	const said = name === void 0 ? void 0 : form?.errors[name];
	const told = said !== void 0;
	const last = (0, import_react.useRef)(null);
	if (told) last.current = said;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		name,
		"data-name": name,
		"data-orientation": orientation,
		invalid: told || invalid,
		inert: form?.pending || void 0,
		onInput: (event) => {
			onInput?.(event);
			if (told && name !== void 0) form?.clear(name);
		},
		className: `group/field grid ${fieldWidth(className)} transition-opacity duration-150 inert:opacity-60 [&_[data-slot=select-label]]:sr-only ${LAYOUT[orientation]} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Horizontal.Provider, {
			value: orientation === "horizontal",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Told.Provider, {
				value: told,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 113,
				columnNumber: 9
			}, this), form && name !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
				match: told,
				children: last.current
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 114,
				columnNumber: 40
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 112,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 95,
		columnNumber: 5
	}, this);
}
/** The control's name. A press on it goes to the control. */
function GlassFieldLabel({ children, optional, className = "", ...rest }) {
	const horizontal = (0, import_react.useContext)(Horizontal);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLabel, {
		className: `flex w-fit max-w-full flex-wrap items-baseline gap-x-1.5 ${LABEL} data-[disabled]:opacity-40 ${horizontal ? "" : `${INSET} pe-0!`} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 125,
			columnNumber: 7
		}, this), optional && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `text-[13px] font-normal text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
			children: [" ", optional]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 127,
			columnNumber: 20
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 124,
		columnNumber: 5
	}, this);
}
/** What the label has no room for: short, and only when it adds something. Right in a GlassFieldset it describes the group. */
function GlassFieldHint({ className = "", ...rest }) {
	const horizontal = (0, import_react.useContext)(Horizontal);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldDescription, {
		className: `text-[13px] leading-5 text-pretty wrap-break-word data-[disabled]:opacity-40 ${QUIET} ${horizontal ? "" : INSET} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 135,
		columnNumber: 10
	}, this);
}
/**
* What is wrong, as GlassInputError says it: a pill that rises in under the control. Here it stays
* while the value is wrong (`hideAfter` 0) and what is below moves down for it, so in a long form
* every message can be read. One per problem, with `match`.
*/
function GlassFieldError({ children, match, hideAfter = 0, onShownChange, className = "" }) {
	const told = (0, import_react.useContext)(Told);
	const [shown, setShown] = (0, import_react.useState)(false);
	const [said, setSaid] = (0, import_react.useState)("");
	const says = children ?? said;
	const room = (0, import_react.useRef)(null);
	const words = (0, import_react.useRef)(null);
	const last = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (shown && words.current?.textContent) last.current = says;
	});
	const seen = () => {
		if (shown && room.current?.closest("[data-slot=\"field\"]")?.contains(document.activeElement)) room.current.scrollIntoView({
			block: "nearest",
			behavior: still() ? "auto" : "smooth"
		});
	};
	const was = (0, import_react.useRef)(shown);
	(0, import_react.useLayoutEffect)(() => {
		if (was.current === shown) return;
		was.current = shown;
		const around = room.current?.closest("form") ?? room.current?.closest("[data-slot=\"field\"]")?.parentElement;
		if (around) followGlass(around);
		if (still()) seen();
	}, [shown]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: room,
		"data-shown": shown || void 0,
		className: "relative col-span-full col-start-1! row-start-20! mt-0! [[data-shown]~&]:invisible",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "absolute inset-x-0 top-2",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputError, {
				match: match ?? (told ? false : void 0),
				hideAfter,
				onShownChange: (next) => {
					setShown(next);
					onShownChange?.(next);
				},
				onSaid: setSaid,
				className: `rounded-[16px]! text-center text-balance whitespace-normal! ${className}`,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 174,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 173,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			onTransitionEnd: seen,
			className: `grid transition-[grid-template-rows] ${EASE} ${shown ? "grid-rows-[1fr]" : "grid-rows-[0fr] delay-150"}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "invisible flex min-h-0 justify-center overflow-clip",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					ref: words,
					className: "px-3.5 pt-[18px] pb-1.5 text-center text-sm leading-5 tracking-[0.02em] text-balance",
					children: shown ? says : last.current
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 195,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 194,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 189,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 172,
		columnNumber: 5
	}, this);
}
/** Fields that belong together, under a GlassFieldsetLegend. `disabled` goes to every control in it. */
function GlassFieldset({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldSet, {
		className: `m-0 flex ${fieldWidth(className)} min-w-0 flex-col gap-5 border-0 p-0 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 204,
		columnNumber: 10
	}, this);
}
/** The group's name, a step over the labels in it. Its first child; a GlassFieldHint for the group stands right under it. */
function GlassFieldsetLegend({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLegend, {
		className: `p-0 text-[15px] leading-5 font-semibold [&:not(:has(+[data-slot=field-description]))]:mb-5 data-[disabled]:opacity-40 ${INK} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 210,
		columnNumber: 10
	}, this);
}
/** Fields side by side. Where each would be narrower than 232 px (two of them under 480 px) they stand one under the other. */
function GlassFieldRow({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `grid ${fieldWidth(className)} grid-cols-[repeat(auto-fit,minmax(min(100%,232px),1fr))] items-start gap-x-4 gap-y-5 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 215,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassFieldLabel as a, GlassFieldsetLegend as c, GlassFieldHint as i, fieldWidth as l, GlassFieldError as n, GlassFieldRow as o, GlassFieldFormContext as r, GlassFieldset as s, GlassField as t };
