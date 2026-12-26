import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as useFieldOptions, f as ComboboxClear, g as ComboboxTrigger, l as Combobox, m as ComboboxInput, o as placed, p as ComboboxCreate, r as LIST_ROW, t as GlassFieldList } from "./glass-field-list-DybdXOCI.js";
import { g as Glyph } from "./glass-parts-DyUxHPok.js";
import { s as INPUT_TEXT, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
//#region src/components/liquid-glass/glass-combobox.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-combobox.tsx";
/** The clear button is UI SDK's, on the page also while there is nothing to clear: the droplet melts in with it. */
var Clear = (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxClear, {
	keepMounted: true,
	...props
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 76,
	columnNumber: 67
}, void 0);
/** The mark of a list, at the field's end. A press on it opens and shuts the list; the keyboard has the arrow keys. */
var FieldChevron = ({ readOnly }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxTrigger, {
	"aria-hidden": true,
	disabled: readOnly || void 0,
	"data-glass-pick": "",
	className: `-my-px -me-2 grid h-[calc(100%+2px)] w-8 shrink-0 cursor-pointer place-items-center disabled:cursor-not-allowed ${readOnly ? "opacity-40" : "opacity-60"}`,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: "chevron-down",
		className: "size-4!"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 82,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 81,
	columnNumber: 3
}, void 0);
function GlassCombobox({ options, loadOptions, value, defaultValue, onValueChange, allowCustom = false, customLabel = (text) => `Add “${text}”`, start, clearable = true, clearLabel = "Clear", empty = "No results", loadingLabel, errorLabel, retryLabel, announcement, size = "md", disabled = false, readOnly = false, required, name, form, shake, tempo, surface, className = "", inputClassName = "", onKeyDown, onFocus, onClick, ...rest }) {
	const list = useFieldOptions(options, loadOptions, { custom: allowCustom });
	const [chosen, setChosen] = (0, import_react.useState)(defaultValue ?? null);
	const [yours, setYours] = (0, import_react.useState)(false);
	if (value !== void 0 && !yours) setYours(true);
	if (value !== void 0 && value !== chosen) setChosen(value);
	const current = value !== void 0 ? value : chosen;
	const text = list.text ?? (current === null ? "" : list.root.itemToLabel(current));
	const fresh = (0, import_react.useRef)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Combobox, {
		...list.root,
		query: text,
		value: yours ? current : value,
		defaultValue,
		onValueChange: (next) => {
			setChosen(next);
			onValueChange?.(next);
		},
		autoHighlight: "selected",
		announcement,
		disabled,
		readOnly,
		required,
		name,
		form,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldList, {
			query: list.query,
			chosen: current,
			empty: allowCustom && list.query ? null : empty,
			loadingLabel,
			errorLabel,
			retryLabel,
			onRetry: list.reload,
			tempo,
			surface,
			last: allowCustom && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxCreate, {
				onCreate: list.create,
				style: placed(7),
				className: LIST_ROW,
				children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 162,
					columnNumber: 19
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "truncate",
					children: customLabel(state.query)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 163,
					columnNumber: 19
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 161,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 159,
				columnNumber: 13
			}, this),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
				...list.field,
				size,
				disabled,
				shake,
				droplet: clearable ? {
					out: text !== "" && !disabled && !readOnly,
					as: Clear,
					"aria-label": clearLabel
				} : void 0,
				className,
				children: [
					current !== null && list.text === null && list.find(current)?.icon || start,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ComboboxInput, {
						...rest,
						render: list.input.render,
						onKeyDown: (event) => {
							onKeyDown?.(event);
							list.input.onKeyDown(event);
						},
						onFocus: (event) => {
							onFocus?.(event);
							fresh.current = true;
						},
						onClick: (event) => {
							onClick?.(event);
							const input = event.currentTarget;
							if (fresh.current && input.selectionStart === input.selectionEnd) input.select();
							fresh.current = false;
						},
						className: `h-full flex-1 text-ellipsis ${INPUT_TEXT} ${inputClassName}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 172,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldChevron, { readOnly }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 192,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 170,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 147,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 129,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCombobox as n, FieldChevron as t };
