import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { At as upTo, C as LINE, Et as softButton, J as TypedInput, Lt as useInputShake, Y as TypedTextarea, gt as onlyChild, t as AUTOFILL, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, f as offProps, g as DEFAULT_SURFACE, o as GlassSwap, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as GlassInputRoom, c as INPUT_SIZES, l as Input, r as GlassInputDroplet, s as INPUT_GLASS, u as InputGroup } from "./glass-input-DF8dWODo.js";
import { t as Textarea } from "./textarea-DpYp4gEd.js";
import { n as TEXTAREA_SIZES } from "./glass-textarea-CYFx3dBa.js";
//#region src/components/liquid-glass/glass-input-group.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-input-group.tsx";
var GroupContext = (0, import_react.createContext)({
	size: "md",
	disabled: false
});
var buttons = {
	sm: `${softButton("sm")} h-6! min-w-6`,
	md: `${softButton("md")} min-w-8`,
	lg: `${softButton("lg")} min-w-10`
};
/** The room at its ends, which gives way to yours. */
var ROOM = /(?<=^|\s)px-\S+/;
var rules = {
	sm: "h-3",
	md: "h-4",
	lg: "h-5"
};
var ROW = "flex h-full items-center gap-x-2 has-[>[data-slot=input-group-button]:first-child]:ps-[3px]! has-[>[data-slot=input-group-button]:nth-last-child(1_of_:not([type=hidden]))]:pe-[3px]! [&>[data-slot=input-group-button]+[data-slot=input-group-button]]:-ms-1";
var BLOCK = "has-[textarea]:h-auto! has-[textarea]:flex-wrap has-[textarea]:px-[3px]! has-[textarea]:pb-[3px]";
var LINES = "has-[>[data-input-group-lines]]:h-auto!";
/** The look of the text in it, for an input of another part of UI SDK (GlassCombobox's). */
var INPUT_TEXT = `min-w-0 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL}`;
function GlassInputGroup({ children, size = "md", disabled = false, shake = true, droplet, material = "clear", surface, className = "", ref, ...rest }) {
	const s = INPUT_SIZES[size];
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const field = useFieldControl();
	const off = disabled || !!field?.disabled;
	const group = (0, import_react.useMemo)(() => ({
		size,
		disabled: off
	}), [size, off]);
	const host = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => host.current, []);
	useInputShake(host, shake);
	useGrow(host, inside);
	const out = !!droplet?.out && !off;
	const drop = droplet ? out ? "apart" : "merged" : "none";
	const width = upTo(className, "w-72");
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : TEXTAREA_SIZES[size].corners;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InputGroup, {
		ref: host,
		"data-glass-host": "",
		className: `group/glass relative inline-flex ${ownHeight(className) ? "shrink-0" : ""} cursor-text has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:opacity-40 ${corners} ${width} ${material === "tinted" ? "border border-transparent" : INPUT_GLASS.fallback.clear} ${className}`,
		...rest,
		children: [
			popup ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
				popup,
				field: true,
				droplet: drop,
				glass: INPUT_GLASS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 153,
				columnNumber: 16
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material,
				surface: made,
				tint: INPUT_GLASS.tint,
				blur: INPUT_GLASS.blur,
				swell: false,
				droplet: drop,
				optics: INPUT_GLASS.optics
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 153,
				columnNumber: 94
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "h-full w-full min-w-0 overflow-clip rounded-[inherit]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: inside,
					style: {
						height: s.h - 2,
						paddingInline: s.pad
					},
					className: `${ROW} ${BLOCK} ${LINES} ${s.icon} ${TEXTAREA_SIZES[size].text}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext.Provider, {
						value: group,
						children
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 157,
						columnNumber: 11
					}, this), droplet && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputRoom, {
						size,
						out,
						className: popup ? "-ms-2" : "-ml-2 rtl:order-first"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 160,
						columnNumber: 23
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 156,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 155,
				columnNumber: 7
			}, this),
			droplet && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputDroplet, {
				size,
				className: `inset-y-0 my-auto ${popup ? "-end-px" : "-right-px"}`,
				...droplet,
				out
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 164,
				columnNumber: 19
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 146,
		columnNumber: 5
	}, this);
}
/** The input: UI SDK's, with every native prop. It takes the room that is left. */
function GlassInputGroupInput({ disabled, className = "", ...rest }) {
	const group = (0, import_react.useContext)(GroupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TypedInput, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 172,
			columnNumber: 25
		}, this),
		disabled: disabled || group.disabled,
		className: `h-full flex-1 text-ellipsis ${INPUT_TEXT} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 172,
		columnNumber: 10
	}, this);
}
/** A text of more than one line, as GlassTextarea's. The controls after it stand in a bar under it. */
function GlassInputGroupTextarea({ rows = 2, maxRows = 8, disabled, className = "", style, ...rest }) {
	const group = (0, import_react.useContext)(GroupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `-mx-[3px] w-[calc(100%+6px)] shrink-0 ${TEXTAREA_SIZES[group.size].above}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TypedTextarea, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 182,
				columnNumber: 17
			}, this),
			autoResize: true,
			rows,
			disabled: disabled || group.disabled,
			className: `block w-full resize-none ${TEXTAREA_SIZES[group.size].beside} ${NO_BARS} ${INPUT_TEXT} ${className}`,
			style: {
				minHeight: `${rows}lh`,
				maxHeight: `${Math.max(rows, maxRows)}lh`,
				...style
			},
			...rest
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 181,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 190,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 180,
		columnNumber: 5
	}, this);
}
/** What is only read: `https://`, a unit, a count, the keys of a shortcut; as quiet as GlassInput's `start` and `end`. A press on it goes to the input. */
function GlassInputGroupText({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `flex shrink-0 items-center gap-1.5 whitespace-nowrap tabular-nums opacity-60 select-none group-has-[textarea]/glass:px-3 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 197,
		columnNumber: 10
	}, this);
}
/** A control of the field: GlassSoftButton's soft capsule in its glass. A label or an icon that changes comes in as in every glass button. */
function GlassInputGroupButton({ children, asChild = false, type = "button", disabled, className = "", ...rest }) {
	const { size, disabled: off } = (0, import_react.useContext)(GroupContext);
	const look = /(^|\s)!?p[xse]?-/.test(className) ? buttons[size].replace(ROOM, "") : buttons[size];
	const shared = {
		...rest,
		"data-slot": "input-group-button",
		"data-glass-pick": "",
		className: `${look} after:absolute after:-inset-y-1 after:inset-x-0 focus-visible:-outline-offset-2! group-has-[:is(input,textarea):disabled]/glass:opacity-100! ${className}`
	};
	if (asChild) {
		const child = onlyChild(children);
		return (0, import_react.cloneElement)(child, {
			...shared,
			...offProps(child, disabled || off || void 0),
			className: `${shared.className} ${child.props.className ?? ""}`
		});
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type,
		disabled: disabled || off,
		...shared,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 218,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 217,
		columnNumber: 5
	}, this);
}
/** A hairline between two of them. */
function GlassInputGroupSeparator({ className = "" }) {
	const { size } = (0, import_react.useContext)(GroupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `w-px shrink-0 ${rules[size]} ${LINE} ${className}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 226,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassInputGroupText as a, GlassInputGroupSeparator as i, GlassInputGroupButton as n, GlassInputGroupTextarea as o, GlassInputGroupInput as r, INPUT_TEXT as s, GlassInputGroup as t };
