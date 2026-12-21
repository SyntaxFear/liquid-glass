import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as FieldControl } from "./field-uSuf9HCA.js";
import { $ as fitWidth, At as upTo, Lt as useInputShake, _t as onlyMost, g as Glyph, l as FITS_PLACE, t as AUTOFILL, tt as givesWay, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { c as INPUT_SIZES, s as INPUT_GLASS } from "./glass-input-DF8dWODo.js";
//#region src/components/liquid-glass/glass-native-select.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-native-select.tsx";
/** The room after the words, with the chevron in it, and how far from the end that stands. */
var ENDS = {
	sm: {
		room: "pe-9",
		chevron: "end-3 size-4"
	},
	md: {
		room: "pe-10",
		chevron: "end-4 size-4"
	},
	lg: {
		room: "pe-11",
		chevron: "end-4.5 size-4"
	}
};
var Options = ({ options }) => {
	const item = ({ value, label = value, disabled }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
		value,
		disabled,
		children: label
	}, value, false, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 5
	}, void 0);
	const runs = [];
	for (const option of options) {
		const last = runs.at(-1);
		if (last && last.group === option.group) last.options.push(option);
		else runs.push({
			group: option.group,
			options: [option]
		});
	}
	return runs.map(({ group, options }, i) => group ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("optgroup", {
		label: group,
		children: options.map(item)
	}, i, false, {
		fileName: _jsxFileName,
		lineNumber: 93,
		columnNumber: 7
	}, void 0) : options.map(item));
};
function GlassNativeSelect({ options, children, value, defaultValue, onValueChange, placeholder, size = "md", variant = "glass", shake = true, surface, className = "", onChange, ref, ...rest }) {
	const s = INPUT_SIZES[size];
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const host = (0, import_react.useRef)(null);
	const select = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => select.current, []);
	useInputShake(host, shake);
	const tell = (next) => onValueChange?.(next || null);
	const latest = (0, import_react.useRef)(tell);
	latest.current = tell;
	(0, import_react.useEffect)(() => {
		const el = select.current;
		const sent = el && [...el.options].find((option) => option.defaultSelected);
		if (sent && !sent.selected) latest.current(el.value);
	}, []);
	const own = value === void 0;
	const empty = placeholder === void 0 ? void 0 : "";
	const chosen = own ? { defaultValue: defaultValue ?? empty } : { value: value ?? "" };
	const first = (own || defaultValue !== void 0 ? defaultValue : value) ?? empty;
	const touched = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		const el = select.current;
		const options = el ? [...el.options] : [];
		const home = options.find((option) => option.value === first);
		if (!el || !home || home.defaultSelected) return;
		const shown = own && !touched.current && !options.some((option) => option.defaultSelected) ? home.value : el.value;
		for (const option of options) option.defaultSelected = option === home;
		el.value = shown;
	});
	(0, import_react.useEffect)(() => {
		const onReset = (event) => {
			const el = select.current;
			if (!el || event.target !== el.form) return;
			const was = el.value;
			setTimeout(() => {
				const next = el.value;
				if (next === was) return;
				if (!own) el.value = was;
				latest.current(next);
			});
		};
		document.addEventListener("reset", onReset);
		return () => document.removeEventListener("reset", onReset);
	}, [own]);
	const native = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
		ref: select,
		...chosen,
		onChange: (event) => {
			touched.current = true;
			onChange?.(event);
			tell(event.currentTarget.value);
		},
		style: { paddingInlineStart: s.pad },
		className: `h-full w-full min-w-0 cursor-pointer appearance-none truncate rounded-[inherit] bg-transparent font-medium outline-none has-[[data-placeholder]:checked]:font-normal has-[[data-placeholder]:checked]:text-current/50 disabled:cursor-not-allowed disabled:opacity-100 ${AUTOFILL} [&_:is(option,optgroup)]:bg-white [&_:is(option,optgroup)]:text-neutral-900 dark:[&_:is(option,optgroup)]:bg-neutral-900 dark:[&_:is(option,optgroup)]:text-white ${ENDS[size].room}`,
		children: [placeholder !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
			value: "",
			"data-placeholder": "",
			disabled: rest.required,
			hidden: rest.required,
			children: placeholder
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 185,
			columnNumber: 9
		}, this), options ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Options, { options }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 189,
			columnNumber: 18
		}, this) : children]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 172,
		columnNumber: 5
	}, this);
	const soft = variant === "soft";
	const width = soft ? fitWidth(className) ? givesWay(className) : onlyMost(className) ? FITS_PLACE : "w-fit max-w-full" : upTo(className, "w-72");
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-full";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: host,
		"data-glass-host": soft ? void 0 : "",
		"data-glass-pick": soft ? "" : void 0,
		onPointerDown: (event) => event.currentTarget.dataset.byHand = "",
		onKeyDown: (event) => delete event.currentTarget.dataset.byHand,
		onBlur: (event) => delete event.currentTarget.dataset.byHand,
		style: {
			height: s.h,
			minHeight: ownHeight(className) ? void 0 : s.h
		},
		className: `group/glass relative ${soft && onlyMost(className) ? "" : "inline-flex"} ${soft || ownHeight(className) ? "shrink-0" : ""} items-center not-data-by-hand:has-[select:focus-visible]:outline-2 not-data-by-hand:has-[select:focus-visible]:outline-offset-2 not-data-by-hand:has-[select:focus-visible]:outline-[#3291FF] has-[select:disabled]:opacity-40 ${s.text} ${corners} ${width} ${soft ? "bg-current/10 transition-[background-color] duration-150 not-has-[select:disabled]:hover:bg-current/15" : INPUT_GLASS.fallback.clear} ${className}`,
		children: [
			!soft && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface: made,
				tint: INPUT_GLASS.tint,
				blur: INPUT_GLASS.blur,
				swell: false,
				optics: INPUT_GLASS.optics
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 213,
				columnNumber: 17
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldControl, {
				...rest,
				render: native
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 214,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "chevron-down",
				className: `pointer-events-none absolute opacity-60 ${ENDS[size].chevron}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 215,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 198,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassNativeSelect as t };
