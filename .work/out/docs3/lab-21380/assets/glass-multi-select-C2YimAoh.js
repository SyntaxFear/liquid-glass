import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as useFieldOptions, d as ComboboxChips, h as ComboboxSelectAll, i as ListCheck, l as Combobox, m as ComboboxInput, o as placed, r as LIST_ROW, t as GlassFieldList, u as ComboboxChip } from "./glass-field-list-DybdXOCI.js";
import { Vt as useValue } from "./glass-parts-DyUxHPok.js";
import { r as useComings, t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { s as INPUT_TEXT, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
import { t as FieldChevron } from "./glass-combobox-Dbpg-BIA.js";
//#region src/components/liquid-glass/glass-multi-select.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-multi-select.tsx";
/**
* The lines of the field: chips as far from the glass on every side as their round ends need to run
* along its own, and an input as tall as they are. A field with none is as tall as an input, its
* text where an input's is.
*/
var LINES = {
	sm: {
		chip: "sm",
		box: "min-h-[30px] py-[3px] has-[[data-glass-chip]:not([inert])]:-ms-[9px]",
		input: "h-6"
	},
	md: {
		chip: "md",
		box: "min-h-[38px] py-[5px] has-[[data-glass-chip]:not([inert])]:-ms-[11px]",
		input: "h-7"
	},
	lg: {
		chip: "lg",
		box: "min-h-[46px] py-[7px] has-[[data-glass-chip]:not([inert])]:-ms-[11px]",
		input: "h-8"
	}
};
/** A chip that the next press of a key acts on: marked by Backspace, or reached with the arrow keys. */
var MARKED = "bg-[#1e6ef4]! text-white! [[data-glass-tone]_&]:text-white!";
var REACHED = "has-[>span:focus]:bg-[#1e6ef4]! has-[>span:focus]:text-white! [[data-glass-tone]_&]:has-[>span:focus]:text-white! [&>span]:outline-none";
/** A chip in the field's glass: Search's soft fill, in the colour of the glass's own words. (A field that is off dims as a whole.) */
var IN_FIELD = "bg-current/10 opacity-100!";
var NONE = [];
function GlassMultiSelect({ options, loadOptions, value, defaultValue, onValueChange, selectAll = false, selectAllLabel = "Select all", max, maxLabel = (most) => `No more than ${most}`, summary = false, removeLabel, empty, loadingLabel, errorLabel, retryLabel, announcement, placeholder, size = "md", disabled = false, readOnly = false, required, name, form, shake, tempo, surface, className = "", inputClassName = "", onKeyDown, onBlur, ...rest }) {
	const list = useFieldOptions(options, loadOptions, { max });
	const [values, setValues] = useValue(value === null ? NONE : value, defaultValue ?? NONE, onValueChange);
	const s = LINES[size];
	const lines = (0, import_react.useRef)(null);
	useComings(lines);
	const [mark, setMark] = (0, import_react.useState)(null);
	const marked = mark !== null && mark === values.at(-1);
	const [gone, setGone] = (0, import_react.useState)(null);
	const full = max !== void 0 && values.length >= max;
	const label = (v) => list.find(v)?.label ?? v;
	const removed = (name) => announcement ? announcement({
		type: "removed",
		label: name
	}) : `${name} removed`;
	const remove = (v) => {
		const held = lines.current?.contains(document.activeElement);
		setMark(null);
		setGone(v);
		list.controller.setValue(values.filter((other) => other !== v));
		if (held) list.controller.focus();
	};
	const chips = values.map((v, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxChip, {
		value: v,
		render: (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			...props,
			size: s.chip,
			icon: list.find(v)?.icon,
			disabled,
			onRemove: readOnly ? void 0 : () => remove(v),
			removeLabel,
			tabStop: false,
			className: `${IN_FIELD} ${REACHED} ${marked && i === values.length - 1 ? MARKED : ""}`,
			children: label(v)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 157,
			columnNumber: 9
		}, this)
	}, v, false, {
		fileName: _jsxFileName,
		lineNumber: 153,
		columnNumber: 5
	}, this));
	const spent = full && !summary && !list.query;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Combobox, {
		multiple: true,
		...list.root,
		value,
		defaultValue,
		onValueChange: setValues,
		maxSelected: max,
		autoHighlight: true,
		announcement,
		disabled,
		readOnly,
		required,
		name,
		form,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldList, {
			query: list.query,
			empty,
			loadingLabel,
			errorLabel,
			retryLabel,
			onRetry: list.reload,
			tempo,
			surface,
			first: selectAll && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxSelectAll, {
				style: placed(0),
				className: LIST_ROW,
				children: [selectAllLabel, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListCheck, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 204,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 202,
				columnNumber: 13
			}, this),
			footer: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				role: "status",
				className: "px-3.5 text-[13px] leading-5 opacity-70 not-empty:pt-2 not-empty:pb-1.5",
				children: full ? maxLabel(max) : null
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 209,
				columnNumber: 11
			}, this),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
				...list.field,
				size,
				disabled,
				shake,
				className,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxChips, {
					ref: lines,
					"data-input-group-lines": "",
					onMouseDown: (event) => event.target instanceof HTMLInputElement || event.preventDefault(),
					className: `relative flex min-w-0 flex-1 flex-wrap items-center gap-1 ${s.box}`,
					children: [
						summary ? values.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "me-1 shrink-0 font-medium whitespace-nowrap",
							children: summary === true ? `${values.length} selected` : summary(values.length)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 222,
							columnNumber: 45
						}, this) : chips,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxInput, {
							...rest,
							render: list.input.render,
							placeholder: values.length ? void 0 : placeholder,
							onKeyDown: (event) => {
								onKeyDown?.(event);
								list.input.onKeyDown(event);
								if (event.defaultPrevented) return;
								if (event.key === "Backspace" && event.currentTarget.value === "" && values.length > 0 && !readOnly && (!marked || event.repeat)) {
									event.preventDefault();
									if (event.repeat || summary) return;
									setMark(values[values.length - 1]);
									setGone(null);
								} else setMark(null);
							},
							onBlur: (event) => {
								onBlur?.(event);
								setMark(null);
							},
							style: { flexBasis: spent ? 0 : `${list.query.length + 1}ch` },
							className: `max-w-full ${spent ? "min-w-0!" : "min-w-8!"} grow text-ellipsis ${s.input} ${spent ? "-ms-1" : values.length && !summary ? "ms-1" : ""} ${INPUT_TEXT} ${inputClassName}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 223,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							role: "status",
							className: "sr-only",
							children: marked ? label(mark) : gone !== null && !values.includes(gone) ? removed(label(gone)) : ""
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 249,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 215,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldChevron, { readOnly }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 253,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 214,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 191,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 176,
		columnNumber: 5
	}, this);
}
//#endregion
export { MARKED as i, IN_FIELD as n, LINES as r, GlassMultiSelect as t };
