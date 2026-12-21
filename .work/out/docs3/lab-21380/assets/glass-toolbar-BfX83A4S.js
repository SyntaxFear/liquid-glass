import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { P as PRESS, Vt as useValue, bt as ownWidth, g as Glyph, gt as onlyChild, m as FullWidth, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, o as GlassSwap, r as GlassLayer, s as OFF_AS_ONE } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { t as Toolbar } from "./toolbar-B6tJPMeB.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { c as bodies, i as GlassButtonGroupSeparator, n as GlassButtonGroup, o as GroupContext, r as GlassButtonGroupItem, s as STACKED, t as Bar } from "./glass-button-group-BhVl92CJ.js";
import { n as useShortcutHint } from "./shortcuts-CptE15JN.js";
import { i as GlassTooltipShortcut, n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { a as GlassMenuItem, c as GlassMenuRadioItem, d as GlassMenuSub, f as GlassMenuSubContent, i as GlassMenuGroup, l as GlassMenuSeparator, m as GlassMenuTrigger, n as GlassMenuCheckboxItem, o as GlassMenuLabel, p as GlassMenuSubTrigger, r as GlassMenuContent, s as GlassMenuRadioGroup, t as GlassMenu, u as GlassMenuShortcut } from "./glass-menu-B3wY9_5Z.js";
import { n as GlassToggleGroupItem, r as GroupContext$1, t as GlassToggleGroup } from "./glass-toggle-group-Dv7ZRSdp.js";
//#region src/components/liquid-glass/glass-toolbar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-toolbar.tsx";
/** A row's height, and the glass's room round its tools (1 px of it is the border), in px. */
var SIZES = {
	sm: {
		item: 28,
		pad: 2,
		across: "h-8 px-px",
		down: "w-max p-px"
	},
	md: {
		item: 32,
		pad: 4,
		across: "h-10 px-[3px]",
		down: "w-max p-[3px]"
	},
	lg: {
		item: 40,
		pad: 4,
		across: "h-12 px-[3px]",
		down: "w-max p-[3px]"
	}
};
/** Round a group (px): the hairline with its margins, or the space between two bodies. Single tools in one body stand side by side. */
var BETWEEN = {
	glass: {
		group: 9,
		tool: 0
	},
	plain: {
		group: 8,
		tool: 8
	}
};
/** The hairline, which is not there between two single tools. */
var LINE = "[:has(>[data-toolbar-part=tool])+&:has(+*>[data-toolbar-part=tool])]:hidden";
var BarContext = (0, import_react.createContext)(null);
var useBar = () => {
	const bar = (0, import_react.useContext)(BarContext);
	if (!bar) throw new Error("GlassToolbar’s parts stand in a <GlassToolbar>.");
	return bar;
};
/** Which of the bar's units a tool is in: two of them may have a tool of the same name. */
var InUnit = (0, import_react.createContext)("");
/** Whether a group is around. A tool that stands in the bar by itself is a group of one. */
var InGroup = (0, import_react.createContext)(false);
/** The value of the toggle group around, and how a toggle changes it. */
var Choice = (0, import_react.createContext)(null);
/** A value that is yours or the tool's own, which stays what it is as the tool folds and comes back. */
function useKept(tool, value, initial, onChange) {
	const { kept } = useBar();
	const name = `${(0, import_react.useContext)(InUnit)} ${tool}`;
	return useValue(value, kept.has(name) ? kept.get(name) : initial, (next) => {
		kept.set(name, next);
		onChange?.(next);
	});
}
var same = (a, b) => a.last === b.last && a.full === b.full && a.folded.size === b.folded.size && [...a.folded].every((key) => b.folded.has(key));
/**
* Which of the bar's units fold, measured: before the first paint, and again when the room or a unit
* changes. Null until then. A unit that has folded is as long as it was when it last stood there; a
* `made` that changes (another size) has them all stand there once more. The dots stand after the
* last unit that can fold.
*/
function useFold(room, bar, units, { vertical, frame, between, dots, made }) {
	const [fit, setFit] = (0, import_react.useState)(null);
	const [was, setWas] = (0, import_react.useState)(made);
	if (was !== made) {
		setWas(made);
		setFit(null);
	}
	const sizes = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const held = (0, import_react.useRef)(false);
	const measure = () => {
		if (!room.current || !bar.current) return;
		const style = getComputedStyle(room.current);
		const free = (vertical ? room.current.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) : room.current.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)) - frame;
		if (free <= 0) return;
		for (const unit of bar.current.querySelectorAll("[data-toolbar-unit]")) {
			const parts = [...unit.children].filter((part) => !part.matches("[data-glass-popup]"));
			const kinds = parts.map((part) => part.getAttribute("data-toolbar-part"));
			sizes.current.set(unit.dataset.toolbarUnit, {
				size: parts.reduce((sum, part) => sum + (parseFloat(getComputedStyle(part)[vertical ? "height" : "width"]) || 0), 0),
				kind: kinds.every(Boolean) ? kinds.length === 1 ? kinds[0] : "group" : void 0
			});
		}
		const all = units.map((unit, i) => ({
			...unit,
			i,
			...sizes.current.get(unit.key) ?? {
				size: 0,
				kind: void 0
			}
		}));
		const can = all.filter((unit) => unit.kind && unit.priority < Infinity);
		const last = can.at(-1)?.i ?? 0;
		const folded = /* @__PURE__ */ new Set();
		const taken = () => {
			const shown = all.flatMap((unit) => [...folded.has(unit.key) ? [] : [unit], ...folded.size && unit.i === last ? [{
				size: dots,
				kind: "tool"
			}] : []]);
			return shown.reduce((sum, { size, kind }, i) => sum + size + (i ? between[kind === "tool" && shown[i - 1].kind === "tool" ? "tool" : "group"] : 0), 0);
		};
		const next = {
			folded,
			last,
			full: Math.ceil(taken() + frame)
		};
		for (const unit of [...can].sort((a, b) => a.priority - b.priority || b.i - a.i)) {
			if (taken() <= free + .5) break;
			folded.add(unit.key);
		}
		held.current = bar.current.contains(document.activeElement);
		setFit((now) => now && same(now, next) ? now : next);
	};
	(0, import_react.useLayoutEffect)(() => {
		if (!held.current || document.activeElement !== document.body) return;
		const tools = bar.current?.querySelectorAll(fit?.folded.size ? "[data-toolbar-more]" : "[data-toolbar-unit] :is(button,a[href])");
		tools?.[tools.length - 1]?.focus();
	}, [bar, fit]);
	const latest = (0, import_react.useRef)(measure);
	latest.current = measure;
	(0, import_react.useLayoutEffect)(() => latest.current());
	(0, import_react.useEffect)(() => {
		const observer = new ResizeObserver(() => latest.current());
		if (room.current) observer.observe(room.current);
		if (bar.current) observer.observe(bar.current);
		return () => observer.disconnect();
	}, [room, bar]);
	return fit;
}
var NONE = /* @__PURE__ */ new Set();
function GlassToolbar({ children, variant = "glass", size = "md", orientation = "horizontal", tone = "blue", moreLabel = "More tools", disabled = false, loop, controller, tempo, surface, slack, className = "", "aria-label": label = "Tools", "aria-labelledby": labelledBy, ...rest }) {
	const room = (0, import_react.useRef)(null);
	const row = (0, import_react.useRef)(null);
	const vertical = orientation === "vertical";
	const glass = variant === "glass";
	const s = SIZES[size];
	const units = import_react.Children.toArray(children).map((child, i) => {
		const key = String((0, import_react.isValidElement)(child) ? child.key : i);
		return {
			child: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InUnit.Provider, {
				value: key,
				children: child
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 335,
				columnNumber: 21
			}, this),
			key,
			priority: (0, import_react.isValidElement)(child) ? child.props.priority ?? 0 : Infinity
		};
	});
	const fit = useFold(room, row, units, {
		vertical,
		frame: glass ? 2 * s.pad : 0,
		between: BETWEEN[variant],
		dots: glass ? s.item : s.item + 2 * s.pad + 2,
		made: `${size} ${orientation} ${variant}`
	});
	const folded = fit?.folded ?? NONE;
	const [open, setOpen] = (0, import_react.useState)(false);
	if (open && !folded.size) setOpen(false);
	const [kept] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
	const [tips] = (0, import_react.useState)(createTooltipController);
	const bar = (0, import_react.useMemo)(() => ({
		at: "bar",
		size,
		vertical,
		glass,
		tone,
		surface,
		tempo,
		off: false,
		kept
	}), [
		size,
		vertical,
		glass,
		tone,
		surface,
		tempo,
		kept
	]);
	const inMenu = (0, import_react.useMemo)(() => ({
		...bar,
		at: "menu",
		off: disabled
	}), [bar, disabled]);
	const line = (0, import_react.useMemo)(() => ({
		size,
		vertical
	}), [size, vertical]);
	const toggles = (0, import_react.useMemo)(() => ({
		size,
		vertical,
		tone
	}), [
		size,
		vertical,
		tone
	]);
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	let shown = 0;
	/** A hairline before all but the first of what lies in one body. */
	const parted = (what) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [glass && shown++ > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupSeparator, { className: `${vertical ? "my-1!" : "mx-1!"} ${LINE}` }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 362,
		columnNumber: 32
	}, this), what] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 361,
		columnNumber: 5
	}, this);
	const more = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Opener, {
		label: moreLabel,
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "more" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 367,
			columnNumber: 37
		}, this),
		more: {
			open,
			onOpenChange: setOpen
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BarContext.Provider, {
			value: inMenu,
			children: units.filter((unit) => folded.has(unit.key)).map((unit, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [i > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, { className: "hidden has-[+[role=group]]:block [[role=group]+&]:block" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 374,
				columnNumber: 25
			}, this), unit.child] }, unit.key, true, {
				fileName: _jsxFileName,
				lineNumber: 372,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 368,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 367,
		columnNumber: 5
	}, this);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: room,
		className: `grid min-w-0 items-start ${glass ? "pointer-events-none" : ""} ${vertical ? `min-h-0 w-fit ${ownHeight(className) ? "" : "h-full"} ${fit ? "" : "overflow-y-clip"}` : `grid-cols-[minmax(0,1fr)] ${has("justify-items") ? "" : "justify-items-start"} ${ownWidth(className) ? "" : "w-full"} ${fit ? "" : "overflow-x-clip"}`} ${className}`,
		...rest,
		children: [
			fit && !vertical && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FullWidth, { of: fit.full }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 390,
				columnNumber: 28
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BarContext.Provider, {
				value: bar,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tips.Provider, {
					value: tips,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar.Provider, {
						value: true,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext.Provider, {
							value: line,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext$1.Provider, {
								value: toggles,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toolbar, {
									ref: row,
									"aria-label": label,
									"aria-labelledby": labelledBy,
									orientation,
									disabled,
									loop,
									controller,
									"data-glass-host": glass ? "" : void 0,
									"data-glass-tempo": tempo,
									className: `col-start-1 row-start-1 flex ${OFF_AS_ONE} font-semibold whitespace-nowrap select-none ${vertical ? "flex-col items-stretch" : "items-center"} ${glass ? `pointer-events-auto ${vertical ? `${bodies[size].stacked} ${s.down}` : `w-max rounded-full ${s.across}`} ${BUTTON_FALLBACK}` : `gap-2 ${vertical ? "h-max min-h-full w-max" : "w-max min-w-full"}`}`,
									children: [glass && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
										surface: made,
										swell: false,
										slack,
										optics: vertical ? STACKED : void 0
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 409,
										columnNumber: 29
									}, this), units.map((unit, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [!folded.has(unit.key) && parted(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										"data-toolbar-unit": unit.key,
										className: "contents",
										children: unit.child
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 414,
										columnNumber: 27
									}, this)), folded.size > 0 && i === fit?.last && parted(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "contents",
										children: more
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 418,
										columnNumber: 69
									}, this))] }, unit.key, true, {
										fileName: _jsxFileName,
										lineNumber: 411,
										columnNumber: 21
									}, this))]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 396,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 395,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 394,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 393,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 392,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 391,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tip, {
				controller: tips,
				side: vertical ? "end" : "top"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 427,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 384,
		columnNumber: 5
	}, this);
}
/** A group's body in the bar: Button Group's glass, or none where the bar is all one body. */
function Body(props) {
	const { glass, size, vertical, surface } = useBar();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
		"data-toolbar-part": "group",
		bare: glass,
		size,
		orientation: vertical ? "vertical" : "horizontal",
		surface,
		...props
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 437,
		columnNumber: 10
	}, this);
}
/** A tool where it stands: in its group's body, or in one of its own. */
function Alone({ children }) {
	return (0, import_react.useContext)(InGroup) ? children : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Body, {
		"data-toolbar-part": "tool",
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 442,
		columnNumber: 43
	}, this);
}
/** A group's rows in the menu, under its name. */
function Rows({ label, disabled = false, children }) {
	const bar = useBar();
	const off = bar.off || disabled;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BarContext.Provider, {
		value: (0, import_react.useMemo)(() => ({
			...bar,
			off
		}), [bar, off]),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuGroup, { children: [label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuLabel, { children: label }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 452,
			columnNumber: 19
		}, this), children] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 451,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 450,
		columnNumber: 5
	}, this);
}
/** Tools that belong together. They fold together too. */
function GlassToolbarGroup({ children, label, disabled, priority: _, ...rest }) {
	if (useBar().at === "menu") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Rows, {
		label,
		disabled,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 463,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Body, {
		"aria-label": label,
		disabled,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InGroup.Provider, {
			value: true,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 469,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 468,
		columnNumber: 5
	}, this);
}
/** Toggles that share one value: one of them, or with `multiple` any. */
function GlassToolbarToggleGroup({ children, label, multiple, value, defaultValue, onValueChange, deselectable = true, disabled, className, priority: _ }) {
	const { at, glass, size, vertical, tone, surface, tempo } = useBar();
	const [chosen, choose] = useKept(`${label} group`, value, defaultValue ?? (multiple ? [] : null), onValueChange);
	if (at === "menu") {
		const list = Array.isArray(chosen) ? chosen : chosen === null ? [] : [chosen];
		const radio = !multiple && !deselectable;
		const on = (one) => list.includes(one);
		const press = (one) => choose(multiple ? on(one) ? list.filter((v) => v !== one) : [...list, one] : on(one) ? null : one);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Rows, {
			label,
			disabled,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Choice.Provider, {
				value: {
					on,
					press,
					radio
				},
				children: radio ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
					value: list[0] ?? null,
					onValueChange: (next) => choose(next),
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 488,
					columnNumber: 13
				}, this) : children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 486,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 485,
			columnNumber: 7
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroup, {
		"data-toolbar-part": "group",
		"aria-label": label,
		multiple: !!multiple,
		value: chosen,
		onValueChange: choose,
		deselectable,
		disabled,
		bare: glass,
		size,
		orientation: vertical ? "vertical" : "horizontal",
		tone,
		surface,
		tempo,
		className,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InGroup.Provider, {
			value: true,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 515,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 499,
		columnNumber: 5
	}, this);
}
/** In one body a tool answers the pointer with a fill of its own. (In a small body the whole of it does, as Button Group's.) */
var FILL = `${PRESS} hover:bg-current/10 active:bg-current/15`;
var RED = "text-red-600 dark:text-red-400 [[data-glass-tone=dark]_&]:text-red-400 [[data-glass-tone=light]_&]:text-red-600";
/** One tooltip for all the tools of the bar: it says the name and the keys of the one that was reached last. */
var Tips = (0, import_react.createContext)(void 0);
function Tip({ controller, side }) {
	const [hint, setHint] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
		controller,
		type: "description",
		onPayloadChange: (next) => setHint(next),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, {
			side,
			children: [hint?.label, hint?.shortcut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShortcut, { shortcut: hint.shortcut }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 537,
				columnNumber: 28
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 535,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 534,
		columnNumber: 5
	}, this);
}
/** A tool with its name and its keys in the tooltip, unless it says all of that itself. */
function Named({ label, shortcut, said, children }) {
	const controller = (0, import_react.useContext)(Tips);
	const keys = useShortcutHint(shortcut || "escape");
	if (said && !shortcut) return children;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		...children.props,
		controller,
		payload: {
			label,
			shortcut
		},
		"aria-keyshortcuts": shortcut ? keys.ariaKeyshortcuts : void 0,
		render: ({ "aria-describedby": _, ...props }) => (0, import_react.cloneElement)(children, props)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 550,
		columnNumber: 5
	}, this);
}
/** The keys at the end of a row that has a mark after them while it is on: without it, they stand where they would beside it. */
function Keys({ shortcut, className }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuShortcut, {
		className,
		children: useShortcutHint(shortcut).text
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 563,
		columnNumber: 10
	}, this);
}
/** One action. */
function GlassToolbarButton({ label, icon, showLabel = !icon, onSelect, shortcut, destructive = false, disabled = false, asChild = false, children, className = "", priority: _, ...rest }) {
	const { at, off, glass } = useBar();
	const link = asChild ? onlyChild(children) : null;
	if (at === "menu") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, {
		asChild,
		disabled: disabled || off,
		destructive,
		shortcut,
		label,
		onSelect: () => onSelect?.(),
		children: link ? (0, import_react.cloneElement)(link, void 0, icon, label, shortcut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuShortcut, {}, "keys", false, {
			fileName: _jsxFileName,
			lineNumber: 573,
			columnNumber: 72
		}, this)) : [
			icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: icon }, "icon", false, {
				fileName: _jsxFileName,
				lineNumber: 573,
				columnNumber: 117
			}, this),
			label,
			shortcut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuShortcut, {}, "keys", false, {
				fileName: _jsxFileName,
				lineNumber: 573,
				columnNumber: 176
			}, this)
		]
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 572,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Alone, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
		label,
		shortcut,
		said: showLabel,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
			asChild,
			disabled,
			"data-glass-pick": glass ? "" : void 0,
			"aria-label": showLabel ? void 0 : label,
			onClick: () => onSelect?.(),
			className: `${showLabel ? "" : "px-0!"} ${glass ? FILL : ""} ${destructive ? RED : ""} ${className}`,
			...rest,
			children: link ? (0, import_react.cloneElement)(link, void 0, icon, showLabel && label) : [icon, showLabel && label]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 579,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 578,
		columnNumber: 7
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 577,
		columnNumber: 5
	}, this);
}
/** A tool that is on or off: by itself, or one of a GlassToolbarToggleGroup. */
function GlassToolbarToggle({ label, icon, showLabel = !icon, value, pressed, defaultPressed = false, onPressedChange, shortcut, disabled = false, className = "", priority: _, ...rest }) {
	const { at, off, glass } = useBar();
	const choice = (0, import_react.useContext)(Choice);
	const grouped = value !== void 0;
	const [own, press] = useKept(label, pressed, defaultPressed, onPressedChange);
	if (at === "menu") {
		const on = choice ? choice.on(value ?? label) : own;
		const face = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			icon,
			label,
			shortcut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Keys, {
				shortcut,
				className: on ? "" : choice?.radio ? "me-[34px]" : "me-[42px]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 599,
				columnNumber: 22
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 596,
			columnNumber: 7
		}, this);
		const row = {
			label,
			disabled: disabled || off,
			className: shortcut && on ? "[&>:last-child]:ms-0" : ""
		};
		return choice?.radio ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
			...row,
			value: value ?? label,
			children: face
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 606,
			columnNumber: 7
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuCheckboxItem, {
			...row,
			value: value ?? label,
			checked: on,
			onCheckedChange: (next) => choice ? choice.press(value ?? label) : press(next),
			children: face
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 610,
			columnNumber: 7
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Alone, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
		label,
		shortcut,
		said: showLabel,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
			value: value ?? label,
			...grouped ? {} : {
				pressed: own,
				onPressedChange: press
			},
			icon,
			disabled,
			"data-glass-pick": glass ? "" : void 0,
			"aria-label": showLabel ? void 0 : label,
			className: `${glass ? FILL : ""} ${className}`,
			...rest,
			children: showLabel ? label : void 0
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 618,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 617,
		columnNumber: 7
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 616,
		columnNumber: 5
	}, this);
}
/** The words a Select shows: the chosen one's, in the room of the longest. */
function Words({ words, all }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "grid justify-items-start",
		children: [all.map((one, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "invisible col-start-1 row-start-1 h-0 overflow-hidden",
			children: one
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 640,
			columnNumber: 9
		}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "col-start-1 row-start-1",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: words }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 645,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 644,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 638,
		columnNumber: 5
	}, this);
}
/** Where a menu's glass comes out of a tool that has none of its own: the tool's middle. */
function Anchor() {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0",
		children: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			bare: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 656,
			columnNumber: 17
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 655,
		columnNumber: 5
	}, this);
}
/** A tool that opens a menu: a submenu where it has folded. */
function Opener({ label, icon, showLabel = !icon, disabled = false, className = "", children, chosen, more }) {
	const { at, off, glass, size, vertical, surface, tempo } = useBar();
	const grouped = (0, import_react.useContext)(InGroup);
	if (at === "menu") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSub, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSubTrigger, {
		disabled: disabled || off,
		className: chosen ? "[&>:last-child]:ms-0" : "",
		children: [
			icon,
			label,
			chosen && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "ms-auto ps-6 text-[13px] font-normal opacity-60",
				children: chosen.words
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 678,
				columnNumber: 22
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 675,
		columnNumber: 9
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSubContent, { children }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 680,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 674,
		columnNumber: 7
	}, this);
	const whole = !glass && !grouped;
	const words = vertical && icon ? void 0 : chosen ?? (showLabel ? {
		words: label,
		all: []
	} : void 0);
	const said = !!words && !chosen;
	const chevron = !more && !vertical;
	const tool = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
		label,
		said,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
			asChild: true,
			disabled,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
				disabled,
				"data-toolbar-more": more ? "" : void 0,
				"data-glass-pick": glass ? "" : void 0,
				"aria-label": chosen ? `${label}: ${chosen.words}` : said ? void 0 : label,
				className: `relative ${words ? "pe-2.5" : chevron ? "gap-0.5! px-2!" : "px-0!"} ${glass ? `${FILL} data-[open]:bg-current/10` : ""} ${className}`,
				children: [
					!whole && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 699,
						columnNumber: 22
					}, this),
					icon,
					words && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Words, { ...words }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 701,
						columnNumber: 21
					}, this),
					chevron && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-down",
						className: `${size === "sm" ? "size-3.5!" : "size-4!"} opacity-60 ${words ? "-ms-0.5" : ""}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 702,
						columnNumber: 23
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 692,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 691,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 690,
		columnNumber: 5
	}, this);
	const { pad } = SIZES[size];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, {
		surface,
		tempo,
		...more,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Alone, { children: tool }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 710,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
			side: vertical ? "end" : "bottom",
			align: more ? "end" : "start",
			sideOffset: 8 + pad,
			alignOffset: -pad,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 711,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 709,
		columnNumber: 5
	}, this);
}
/** A tool that opens a menu of its own. */
function GlassToolbarMenu({ priority: _, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Opener, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 720,
		columnNumber: 10
	}, this);
}
/** One of several, shown in the bar: the style of a paragraph, a typeface, a zoom. */
function GlassToolbarSelect({ options, value, defaultValue = null, onValueChange, priority: _, ...tool }) {
	const [chosen, choose] = useKept(`${tool.label} select`, value, defaultValue, onValueChange);
	const now = options.find((option) => option.value === chosen);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Opener, {
		...tool,
		chosen: {
			words: now?.label ?? tool.label,
			all: options.map((option) => option.label)
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
			value: chosen,
			onValueChange: (next) => choose(next),
			children: options.map((option) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
				value: option.value,
				label: option.label,
				disabled: option.disabled,
				closeOnSelect: true,
				children: [option.icon, option.label]
			}, option.value, true, {
				fileName: _jsxFileName,
				lineNumber: 731,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 729,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 728,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassToolbarSelect as a, GlassToolbarMenu as i, GlassToolbarButton as n, GlassToolbarToggle as o, GlassToolbarGroup as r, GlassToolbarToggleGroup as s, GlassToolbar as t };
