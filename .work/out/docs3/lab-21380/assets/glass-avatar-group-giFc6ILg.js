import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { M as PLATE, U as SPRING, a as EASE, u as FOCUS, wt as settled, y as INK } from "./glass-parts-DyUxHPok.js";
import { n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { t as useRoving } from "./glass-roving-DuuCRqXK.js";
import { a as GlassAvatarContext, n as AVATAR_CORNER, o as roundHole, r as AVATAR_EDGE, t as AVATAR } from "./glass-avatar-14wlvkel.js";
//#region src/components/liquid-glass/glass-avatar-group.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-avatar-group.tsx";
/** Each lies under the one before by this share of its size, and spread apart they stand this many px from each other. */
var OVERLAP = .25;
var APART = 4;
/**
* How far apart they are is one length, and the row's shift that keeps the one pointed at in its
* place another. Both are registered, so CSS can move them on the kit's spring, and every place and
* every notch is worked out from them: they cannot come apart, however often it turns round.
*/
var CSS = `
@property --glass-avatars-apart{syntax:'<length>';inherits:true;initial-value:0px}
@property --glass-avatars-shift{syntax:'<length>';inherits:true;initial-value:0px}
[data-glass-avatars]{transition:--glass-avatars-apart .25s cubic-bezier(.2,.8,.2,1),--glass-avatars-shift .25s cubic-bezier(.2,.8,.2,1)}
[data-glass-avatars][data-apart]{transition-duration:.6s;transition-timing-function:${SPRING}}
@media (prefers-reduced-motion:reduce){[data-glass-avatars]{--glass-avatars-apart:0px!important;--glass-avatars-shift:0px!important}}
`;
/** What the avatar before cuts out of this one, with its dot and its badge: `apart` px further off as the row spreads. */
function neighbour(size, shape, dotted, badged) {
	const { px, gap, dot, badge } = AVATAR[size];
	const start = (from) => `var(--glass-start) calc(${from}px - var(--glass-avatars-apart))`;
	const before = -.75 * px;
	const edge = AVATAR_EDGE[shape] * px;
	const onEdge = (across, side) => roundHole(`circle ${across / 2 + gap}px`, `${start(before + px - edge)} ${side} ${edge}px`);
	const holes = [...dotted ? [onEdge(dot, "bottom")] : [], ...badged ? [onEdge(badge, dotted ? "top" : "bottom")] : []];
	if (shape === "circle") holes.push(roundHole(`circle ${px / 2 + gap}px`, `${start(before + px / 2)} top 50%`));
	else {
		const wide = 4 * px;
		const side = px + 2 * gap;
		const r = AVATAR_CORNER * px + gap;
		const square = (x) => `M${x + r} ${-gap}h${side - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${side - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - side}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - side}a${r} ${r} 0 0 1 ${r} ${-r}z`;
		const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} ${px}"><path fill-rule="evenodd" d="M0 0h${wide}v${px}H0z${square(-gap)}${square(wide - px - gap)}"/></svg>`;
		holes.push(`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${start(before)} top 0/${wide}px ${px}px no-repeat intersect`);
	}
	return holes;
}
function GlassAvatarGroup({ children, max = Infinity, total, size = "md", shape = "circle", spread = true, onMoreClick, moreLabel = (count) => `${count} more`, className = "", style, ...rest }) {
	const row = (0, import_react.useRef)(null);
	const [tooltip] = (0, import_react.useState)(createTooltipController);
	const [at, setAt] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const on = (0, import_react.useRef)({
		pointer: false,
		focus: false
	});
	const over = (0, import_react.useRef)(null);
	useRoving(row, "[data-glass-avatar-stop]");
	const wordsOf = ({ props }) => props.name ?? props["aria-label"] ?? "";
	const reach = (by, index) => {
		on.current[by] = true;
		if (spread) setAt((was) => was ?? index);
	};
	const leave = (by) => {
		on.current[by] = false;
		if (!on.current.pointer && !on.current.focus) setAt(null);
	};
	(0, import_react.useLayoutEffect)(() => {
		if (!over.current || over.current.isConnected) return;
		over.current = null;
		leave("pointer");
	});
	const all = import_react.Children.toArray(children).filter(import_react.isValidElement);
	const shown = all.slice(0, Math.max(0, max));
	const more = Math.max(all.length, total ?? 0) - shown.length;
	const { px, gap } = AVATAR[size];
	const apart = OVERLAP * px + APART;
	const cut = OVERLAP * px + gap;
	const middle = Math.min(at ?? 0, shown.length - (more > 0 ? 0 : 1));
	const around = (0, import_react.useMemo)(() => {
		const of = (holes) => ({
			size,
			shape,
			holes
		});
		return {
			first: of([]),
			after: [false, true].map((dotted) => [false, true].map((badged) => of(neighbour(size, shape, dotted, badged))))
		};
	}, [size, shape]);
	const after = ({ props }) => {
		const inside = settled(props.children);
		const { status, badge } = !props.status && props.badge == null && (0, import_react.isValidElement)(inside) ? inside.props : props;
		return around.after[+!!status][+(badge != null)];
	};
	const corners = shape === "circle" ? "rounded-full" : "rounded-[22%]";
	const stop = {
		"data-glass-avatar-stop": "",
		className: `${corners} ${FOCUS}`
	};
	const place = (index, item, key) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "listitem",
		onPointerEnter: (event) => {
			if (index < shown.length) setName(wordsOf(shown[index]));
			if (event.pointerType === "touch") return;
			over.current = event.currentTarget;
			reach("pointer", index);
		},
		onFocus: (event) => {
			if (index < shown.length) setName(wordsOf(shown[index]));
			if (event.target.matches(":focus-visible")) reach("focus", index);
		},
		className: `relative flex ${corners} transition-[transform] ${EASE} group-data-[apart]/avatars:before:absolute group-data-[apart]/avatars:before:-inset-x-0.5 group-data-[apart]/avatars:before:top-0 group-data-[apart]/avatars:before:-bottom-0.5 has-focus-visible:z-50! motion-safe:group-data-[apart]/avatars:hover:[transform:translateY(-2px)] motion-safe:group-data-[apart]/avatars:has-focus-visible:[transform:translateY(-2px)]`,
		style: {
			marginInlineStart: index ? -.25 * px : void 0,
			zIndex: shown.length + 1 - index,
			translate: `calc((var(--glass-avatars-apart) * ${index} - var(--glass-avatars-shift)) * var(--glass-way))`,
			"--glass-avatar-cut": index ? `max(0px,${cut}px - var(--glass-avatars-apart) * ${cut / apart})` : void 0
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatarContext.Provider, {
			value: index ? after(shown[index - 1]) : around.first,
			children: item
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 163,
			columnNumber: 7
		}, this)
	}, key, false, {
		fileName: _jsxFileName,
		lineNumber: 140,
		columnNumber: 5
	}, this);
	const holes = shown.length ? after(shown[shown.length - 1]).holes : [];
	const number = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "absolute inset-0 rounded-[inherit]",
		style: holes.length ? { mask: holes.join() } : void 0,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `absolute inset-px grid place-items-center rounded-[inherit] ps-(--glass-avatar-cut,0px) font-semibold ${AVATAR[size].text} ${PLATE} ${INK}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "absolute inset-0 rounded-[inherit] bg-current/10 opacity-0 transition-opacity duration-150 group-hover/more:opacity-100"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 172,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", {
				className: "relative",
				children: more > 99 ? "99+" : `+${more}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 173,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 171,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 169,
		columnNumber: 5
	}, this);
	const disc = `relative block shrink-0 leading-none select-none ${AVATAR[size].box}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: row,
		role: "list",
		"data-glass-avatars": "",
		"data-apart": at === null ? void 0 : "",
		onPointerLeave: () => leave("pointer"),
		onBlur: (event) => !event.currentTarget.contains(event.relatedTarget) && leave("focus"),
		className: `group/avatars relative isolate inline-flex shrink-0 align-middle [--glass-start:left] [--glass-way:1] rtl:[--glass-start:right] rtl:[--glass-way:-1] ${className}`,
		...rest,
		style: {
			"--glass-avatars-apart": `${at === null ? 0 : apart}px`,
			"--glass-avatars-shift": `${middle * apart}px`,
			...style
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
				href: "liquid-glass-avatars",
				precedence: "default",
				children: CSS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 190,
				columnNumber: 7
			}, this),
			shown.map((avatar, index) => {
				if (!wordsOf(avatar)) return place(index, avatar, avatar.key);
				return place(index, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
					...avatar.props,
					controller: tooltip,
					...stop,
					className: `${stop.className} ${avatar.props.className ?? ""}`,
					render: ({ "aria-describedby": _, type: __, ...props }) => (0, import_react.createElement)(avatar.type, props)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 197,
					columnNumber: 11
				}, this), avatar.key);
			}),
			more > 0 && place(shown.length, onMoreClick ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				"data-glass-pick": "",
				"data-glass-avatar": "",
				"aria-label": moreLabel(more),
				onClick: onMoreClick,
				...stop,
				className: `group/more cursor-pointer ${disc} ${stop.className} transition-[background-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100`,
				children: number
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 213,
				columnNumber: 13
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "img",
				"data-glass-avatar": "",
				"aria-label": moreLabel(more),
				className: `${disc} ${corners}`,
				children: number
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 217,
				columnNumber: 13
			}, this), "more"),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
				controller: tooltip,
				type: "description",
				toggleable: true,
				children: name && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, { children: name }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 224,
					columnNumber: 18
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 223,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 179,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassAvatarGroup as t };
