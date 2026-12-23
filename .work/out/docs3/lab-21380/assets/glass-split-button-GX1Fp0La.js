import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { I as QUIET_ON_GLASS, Vt as useValue, bt as ownWidth, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { i as GlassButtonGroupSeparator, n as GlassButtonGroup, r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { c as GlassMenuRadioItem, s as GlassMenuRadioGroup } from "./glass-menu-B3wY9_5Z.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { a as GlassDropdownMenuTrigger, n as GlassDropdownMenuContent, r as GlassDropdownMenuItem, t as GlassDropdownMenu } from "./glass-dropdown-menu-P2WMwwjz.js";
//#region src/components/liquid-glass/glass-split-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-split-button.tsx";
/** The label stands as far from the glass as GlassButton's does, whose line, on clear glass, comes on top of its padding; the chevron's part is about as wide as it is tall. */
var PARTS = {
	sm: {
		clear: "ps-3.75",
		tinted: "ps-3.5",
		main: "pe-2.5",
		more: "px-2"
	},
	md: {
		clear: "ps-4.25",
		tinted: "ps-4",
		main: "pe-3",
		more: "px-2.5"
	},
	lg: {
		clear: "ps-5.25",
		tinted: "ps-5",
		main: "pe-3.5",
		more: "px-3"
	}
};
/** A row that destroys, as Dropdown Menu's has it, for a list of choices, whose rows know no such thing. */
var RED = "text-red-600 dark:text-red-400 group-data-[glass-tone=light]/glass:text-red-600 group-data-[glass-tone=dark]/glass:text-red-400";
function GlassSplitButton({ actions, onAction, remember = false, value, defaultValue, onValueChange, pendingLabel, menuLabel = "More options", size = "md", disabled = false, material, surface, tint, tempo, side, align, className = "", ...rest }) {
	const id = (0, import_react.useId)();
	const [chosen, choose] = useValue(value, defaultValue ?? actions[0]?.value, onValueChange);
	const main = remember && actions.find((action) => action.value === chosen) || actions[0];
	const [busy, setBusy] = (0, import_react.useState)(false);
	const running = (0, import_react.useRef)(false);
	const alive = (0, import_react.useRef)(true);
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => void (alive.current = false);
	}, []);
	const run = (action) => {
		if (running.current) return;
		const work = onAction(action);
		if (!work || typeof work.then !== "function") return;
		running.current = true;
		setBusy(true);
		Promise.resolve(work).finally(() => {
			running.current = false;
			if (alive.current) setBusy(false);
		});
	};
	if (!main) return null;
	/** There are others. */
	const more = actions.length > 1;
	const made = material ?? (/(^|\s)!?bg-/.test(className) ? "tinted" : "clear");
	const quiet = made === "tinted" ? "" : QUIET_ON_GLASS;
	const face = (action) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [action.icon, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "block",
			children: action.label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 143,
			columnNumber: 9
		}, this), action.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `block max-w-60 text-[13px] leading-[18px] font-normal text-pretty whitespace-normal ${quiet}`,
			children: action.description
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 144,
			columnNumber: 32
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 142,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 140,
		columnNumber: 5
	}, this);
	const row = (action) => action.description ? "h-auto min-h-10 py-2 [&>svg]:self-start [&>svg]:mt-[3px]" : "";
	const s = PARTS[size];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenu, {
		surface,
		tempo,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
				"data-glass-split": id,
				size,
				material,
				surface,
				tint,
				tempo,
				disabled,
				className: `${ownWidth(className) ? "" : "w-auto"} ${className}`,
				...rest,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
						"aria-busy": busy || void 0,
						"aria-disabled": busy || main.disabled || disabled || void 0,
						onClick: () => !busy && !main.disabled && run(main.value),
						className: `flex-1 ${more ? `${s[made]} ${s.main}` : ""} ${busy ? "pointer-events-auto! cursor-progress! opacity-100!" : ""}`,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
							size: size === "sm" ? "xs" : "sm",
							label: ""
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 155,
							columnNumber: 19
						}, this) : main.icon, busy ? pendingLabel ?? main.label : main.label]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 154,
						columnNumber: 9
					}, this),
					more && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupSeparator, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 158,
						columnNumber: 18
					}, this),
					more && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuTrigger, {
						asChild: true,
						disabled: busy || disabled,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
							"aria-label": menuLabel,
							className: s.more,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
								name: "chevron-down",
								className: `${size === "sm" ? "size-3.5!" : "size-4!"} opacity-60`
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 162,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 161,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 160,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 152,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "status",
				className: "sr-only fixed!",
				children: busy ? pendingLabel : ""
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 167,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuContent, {
				anchor: `[data-glass-split="${id}"]`,
				side,
				align,
				children: remember ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
					value: main.value,
					onValueChange: (next) => choose(next),
					children: actions.map((action, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
						value: action.value,
						disabled: action.disabled,
						closeOnSelect: true,
						style: { "--glass-i": i },
						className: `${row(action)} ${action.destructive ? RED : ""}`,
						children: face(action)
					}, action.value, false, {
						fileName: _jsxFileName,
						lineNumber: 174,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 172,
					columnNumber: 11
				}, this) : actions.slice(1).map((action) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuItem, {
					disabled: action.disabled,
					destructive: action.destructive,
					onSelect: () => run(action.value),
					className: row(action),
					children: face(action)
				}, action.value, false, {
					fileName: _jsxFileName,
					lineNumber: 181,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 170,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 151,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSplitButton as t };
