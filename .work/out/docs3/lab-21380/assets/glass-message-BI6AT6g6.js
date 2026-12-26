import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE, M as PLATE, N as POP, Ot as still, P as PRESS, U as SPRING, V as SLIDE, g as Glyph, gt as onlyChild, k as PICKED, u as FOCUS, y as INK } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles, o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { r as GlassReactionBar } from "./glass-emoji-picker-BMbqTVvB.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { r as useComings } from "./glass-chip-D4VuKj53.js";
import { r as GlassMarkerAction } from "./glass-marker-DSKW7aV5.js";
import { o as PopoverTrigger, r as PopoverContent, t as Popover } from "./popover-Do2Qpl-V.js";
import { a as GlassProse } from "./glass-typography-j6ZTqK7y.js";
//#region src/components/liquid-glass/glass-message.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-message.tsx";
var LABELS = {
	me: "You",
	sending: "Sending",
	sent: "Sent",
	read: "Read",
	failed: "Not sent",
	retry: "Retry",
	typing: "Typing",
	react: "React"
};
var ONE = "[data-glass-message]";
/** One that goes on from the message above it. (`data-glass-apart`: same side, another author.) */
var NEXT = ["me", "them"].map((who) => `[data-glass-message=${who}]+[data-glass-message=${who}]:not([data-glass-apart])`);
/** One that is gone on from. The attribute says so once the script has seen it; `:has` is for the page as the server wrote it, since with it every message is styled again whenever one comes. */
var FOLLOWED = ["[data-glass-followed]", ...["me", "them"].map((who) => `[data-glass-message=${who}]:not([data-glass-met]):has(+[data-glass-message=${who}]:not([data-glass-apart]))`)];
/** The shades a word goes through as it comes in, the first of them nothing at all. */
var SHADES = 9;
/**
* A sheet, since it is about what stands next to what: that way a run is joined in the page as the server
* wrote it. It lies under every class of yours. The corners are Messages': 20 px, and 6 between two of a run. (2 px are seen between two of them, whose lines lie outside: 4 of theirs.)
*/
var MESSAGE_CSS = `@layer properties,theme,base,components,utilities;@layer utilities.glass-message{
:where(${ONE}){--glass-message-head:20px;--glass-message-foot:20px}
:where(*+${ONE}){margin-top:12px}
:where(${NEXT}){--glass-message-head:6px;margin-top:2px}
:where([data-glass-message=them]+[data-glass-message=them]:not([data-glass-apart])){margin-top:4px}
:where(*+${ONE}[data-glass-plain],[data-glass-plain]+${ONE}){margin-top:24px}
:where(${FOLLOWED}){--glass-message-foot:6px}
:where([data-glass-message-bubble]){border-radius:20px}
:where([data-glass-message=them] [data-glass-message-bubble]){border-start-start-radius:var(--glass-message-head);border-end-start-radius:var(--glass-message-foot)}
:where([data-glass-message=me] [data-glass-message-bubble]){border-start-end-radius:var(--glass-message-head);border-end-end-radius:var(--glass-message-foot)}
:where(${NEXT}) :where([data-glass-message-name]){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
:where(${FOLLOWED}) :where([data-glass-message-avatar]){visibility:hidden}
:where([data-glass-message-meta]){display:flex}
:where(${FOLLOWED}) :where([data-glass-message-meta]:not([data-glass-keep])),:where([data-glass-message-when]){display:none}
:where(${FOLLOWED}) :where([data-glass-message-when]){display:block}
:where([data-glass-message-body] a){--glass-message-ink:var(--glass-prose-link)}
}
@keyframes glass-typing{0%,60%,to{opacity:.35;scale:.8}30%{opacity:.9;scale:1}}
@keyframes glass-typing-still{0%,60%,to{opacity:.35}30%{opacity:.9}}
[data-glass-typing]{animation:glass-typing 1.2s ease-in-out infinite both}
@media (prefers-reduced-motion:reduce){[data-glass-typing]{animation-name:glass-typing-still}}
${Array.from({ length: SHADES }, (_, i) => `[data-glass-fresh]::highlight(glass-fresh-${i}),[data-glass-fresh] ::highlight(glass-fresh-${i}){color:color-mix(in srgb,var(--glass-message-ink) ${Math.round(100 * (1 - (1 - (i && i - .5) / 8) ** 2))}%,transparent)}`).join("\n")}`;
/** Says of a message on the page whether the one above it, on the same side, is by somebody else (CSS cannot compare two names), and of that one whether it is gone on from. */
function part(one) {
	const isMessage = (el) => el instanceof HTMLElement && el.matches(ONE);
	const below = isMessage(one) ? one : void 0;
	const above = below?.previousElementSibling;
	if (!below) return;
	below.toggleAttribute("data-glass-met", true);
	const { glassJoined, glassAuthor, glassMessage } = below.dataset;
	const apart = glassJoined ? glassJoined === "false" : isMessage(above) && above.dataset.glassAuthor !== glassAuthor;
	below.toggleAttribute("data-glass-apart", apart);
	if (isMessage(above)) above.toggleAttribute("data-glass-followed", !apart && above.dataset.glassMessage === glassMessage);
}
/** How long a word takes to come in, how often its shade is drawn again, and how far apart the words set off, all that wait within `most` (ms). */
var FADE = {
	time: 320,
	every: 40,
	apart: 24,
	most: 240
};
/** The caret is still while words come, and breathes this long after the last (ms). */
var REST = 500;
var shades;
/** One for each shade, from nothing to the full colour, for all messages of the page. */
function shadesOf() {
	shades ??= typeof Highlight === "undefined" || !CSS.highlights ? [] : Array.from({ length: SHADES }, (_, i) => {
		const shade = new Highlight();
		CSS.highlights.set(`glass-fresh-${i}`, shade);
		return shade;
	});
	return shades;
}
/**
* While `on`: what is new in the text fades in, word by word, the caret stands after the last one, and a bubble
* that held three dots opens to its first words. It reads the page, not React: the text may come from anywhere.
*/
function useArriving(body, caret, on) {
	(0, import_react.useLayoutEffect)(() => {
		const el = body.current;
		const mark = caret.current;
		if (!on || !el || !mark) return;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const bubble = el.closest("[data-glass-message-bubble]");
		let fresh = [];
		let drawn = [];
		/** The length of the text, and without what is empty at its end. */
		let length = 0;
		let solid = 0;
		let done = false;
		let timer = 0;
		let dots;
		const texts = () => document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
		/** The caret goes with the words that have set off, not with those still waiting. */
		const place = () => {
			const now = performance.now();
			const waiting = fresh.find((word) => word.born > now);
			const upTo = waiting ? waiting.from : solid;
			mark.hidden = !upTo;
			if (!solid) return void (dots = bubble?.getBoundingClientRect());
			const walk = texts();
			let start = length;
			for (let node = walk.lastChild(); node; node = walk.previousNode()) {
				start -= node.data.length;
				if (start >= upTo) continue;
				const range = new Range();
				range.setStart(node, upTo - start - 1);
				range.setEnd(node, upTo - start);
				const last = [...range.getClientRects()].pop();
				if (!last) return;
				const box = mark.parentElement.getBoundingClientRect();
				const x = getComputedStyle(node.parentElement).direction === "rtl" ? last.left - 4 : last.right + 2;
				mark.style.height = `${last.height}px`;
				mark.style.transform = `translate(${(x - box.left).toFixed(1)}px,${(last.top - box.top).toFixed(1)}px)`;
				return;
			}
		};
		const paint = () => {
			clearTimeout(timer);
			for (const [shade, range] of drawn) shade?.delete(range);
			drawn = [];
			const now = performance.now();
			fresh = fresh.filter((word) => now - word.born < FADE.time);
			if (!done) place();
			el.toggleAttribute("data-glass-fresh", fresh.length > 0);
			if (!fresh.length) return;
			const walk = texts();
			let end = length;
			let i = fresh.length - 1;
			for (let node = walk.lastChild(); node && i >= 0; node = walk.previousNode()) {
				const start = end - node.data.length;
				for (; i >= 0 && fresh[i].to > start; i--) {
					const { from, to, born } = fresh[i];
					const shade = shadesOf()[born > now ? 0 : 1 + Math.floor((now - born) / FADE.time * 8)];
					const range = new Range();
					range.setStart(node, Math.max(from, start) - start);
					range.setEnd(node, Math.min(to, end) - start);
					shade?.add(range);
					drawn.push([shade, range]);
					if (from < start) break;
				}
				end = start;
			}
			timer = window.setTimeout(paint, FADE.every);
		};
		const read = () => {
			const text = el.textContent ?? "";
			const now = performance.now();
			if (text.length > length) {
				const words = [...text.slice(length).matchAll(/\s*\S+/g)];
				const waiting = fresh.filter((word) => word.born > now);
				const apart = Math.min(FADE.apart, FADE.most / (waiting.length + words.length));
				for (const [i, word] of waiting.entries()) word.born = Math.min(word.born, now + (i + 1) * apart);
				const first = Math.max(now, (fresh.at(-1)?.born ?? 0) + apart);
				for (const [i, word] of words.entries()) fresh.push({
					from: length + word.index,
					to: length + word.index + word[0].length,
					born: first + i * apart
				});
			} else fresh = fresh.filter((word) => word.to <= text.length);
			length = text.length;
			solid = text.trimEnd().length;
			paint();
		};
		const blink = still ? void 0 : mark.animate([
			{ opacity: 1 },
			{ opacity: .1 },
			{ opacity: 1 }
		], {
			duration: 1100,
			iterations: Infinity,
			easing: "ease-in-out",
			delay: REST
		});
		const change = () => {
			el.style.setProperty("--glass-message-ink", getComputedStyle(el).color);
			read();
			if (blink) blink.currentTime = 0;
			if (dots && length && bubble) {
				const box = bubble.getBoundingClientRect();
				const wide = Math.max(0, box.width - dots.width);
				const far = getComputedStyle(bubble).borderRadius;
				const toRight = bubble.closest(ONE)?.dataset.glassMessage === "me" === (getComputedStyle(bubble).direction === "rtl");
				const out = -3;
				const from = `inset(${out}px ${out + (toRight ? wide : 0)}px ${out + Math.max(0, box.height - dots.height)}px ${out + (toRight ? 0 : wide)}px round ${far})`;
				if (!still) bubble.animate([{ clipPath: from }, { clipPath: `inset(${out}px round ${far})` }], {
					duration: 250,
					easing: "cubic-bezier(0.2,0.8,0.2,1)"
				});
				dots = void 0;
			}
		};
		length = el.textContent?.length ?? 0;
		solid = el.textContent?.trimEnd().length ?? 0;
		change();
		const watch = new MutationObserver(change);
		watch.observe(el, {
			childList: true,
			characterData: true,
			subtree: true
		});
		const size = new ResizeObserver(place);
		size.observe(el);
		return () => {
			watch.disconnect();
			size.disconnect();
			blink?.cancel();
			done = true;
			read();
		};
	}, [
		body,
		caret,
		on
	]);
}
/** One tooltip for all that can be pressed in a message. */
var Tips = (0, import_react.createContext)(void 0);
/** Its words are those of what was reached last; its pane is in the page once somebody was near. */
function Tip({ controller, near }) {
	const [words, setWords] = (0, import_react.useState)();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
		controller,
		type: "description",
		onPayloadChange: setWords,
		children: near && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, { children: words }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 331,
			columnNumber: 16
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 330,
		columnNumber: 5
	}, this);
}
/** A small round button for `actions`: an icon and its name, on GlassSoftButton's `sm`. */
function GlassMessageAction({ label, children, asChild = false, className = "", ...rest }) {
	const controller = (0, import_react.useContext)(Tips);
	if (asChild) {
		const child = onlyChild(children);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
			controller,
			payload: label,
			"aria-label": label,
			...rest,
			...child.props,
			render: ({ "aria-describedby": _, ...props }) => (0, import_react.cloneElement)(child, props)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 343,
			columnNumber: 12
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		controller,
		payload: label,
		"aria-label": label,
		...rest,
		render: ({ "aria-describedby": _, ...props }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			...props,
			size: "sm",
			iconOnly: true,
			className
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 351,
			columnNumber: 56
		}, this),
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 346,
		columnNumber: 5
	}, this);
}
var SMILE = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "2",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M8.5 14.2a4.2 4.2 0 0 0 7 0M9 9.6h.01M15 9.6h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 360,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 359,
	columnNumber: 3
}, void 0);
/** The button for a reaction, and the bar it opens. */
function ReactButton({ label, mine, me, open: asked, setOpen, onReact }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
		open: asked,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageAction, { label }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 368,
				columnNumber: 31
			}, this),
			children: SMILE
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 368,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
			"data-glass-skip": "",
			"aria-label": label,
			side: "top",
			align: me ? "end" : "start",
			sideOffset: 8,
			collisionPadding: 8,
			className: `w-max outline-none ${POP}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassReactionBar, {
				size: "md",
				value: mine ?? null,
				onValueChange: (emoji) => {
					setOpen(false);
					const pressed = emoji ?? mine;
					if (pressed) onReact(pressed);
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 370,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 369,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 367,
		columnNumber: 5
	}, this);
}
/** What stands on the edge of a bubble, half on it: opaque, as the disc on Toast's corner is, and with its hair of shadow. */
var ON_EDGE = "shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] [[data-glass-tone=light]_&]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] [[data-glass-tone=dark]_&]:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)]";
var FACE = {
	theirs: "bg-white dark:bg-neutral-800 [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=dark]_&]:bg-neutral-800",
	mine: "bg-[color-mix(in_srgb,#0088ff_14%,#fff)] dark:bg-[color-mix(in_srgb,#0091ff_30%,#262626)] [[data-glass-tone=light]_&]:bg-[color-mix(in_srgb,#0088ff_14%,#fff)] [[data-glass-tone=dark]_&]:bg-[color-mix(in_srgb,#0091ff_30%,#262626)]"
};
/** One emoji and how many gave it, on the edge of the bubble. One that comes later lands there. */
/** The number on one's own reaction: TONE's blue, a shade lighter in the dark, where the ground of `mine` is blue itself (4.5:1). */
var MINE_INK = "text-blue-700 dark:text-blue-300 in-data-[glass-tone=light]:text-blue-700! in-data-[glass-tone=dark]:text-blue-300!";
function Reaction({ emoji, count = 1, mine = false, label, lands, onReact }) {
	const pill = (0, import_react.useRef)(null);
	const tips = (0, import_react.useContext)(Tips);
	const came = (0, import_react.useRef)(lands);
	const [near, setNear] = (0, import_react.useState)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (!came.current) return;
		came.current = false;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		pill.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
			duration: 150,
			easing: "ease-out"
		});
		if (!still) pill.current?.animate([{ scale: .7 }, { scale: 1 }], {
			duration: 600,
			easing: SPRING
		});
	}, []);
	const look = `inline-flex h-6 shrink-0 items-center gap-1 rounded-full px-2 text-[13px] leading-none font-medium tabular-nums ${ON_EDGE} ${mine ? `${FACE.mine} ${MINE_INK}` : `${FACE.theirs} ${INK}`}`;
	const face = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: emoji }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 415,
			columnNumber: 7
		}, this),
		count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "pe-0.5",
			children: near ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
				value: count,
				follow: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 416,
				columnNumber: 54
			}, this) : count
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 416,
			columnNumber: 21
		}, this),
		label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 417,
			columnNumber: 17
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 414,
		columnNumber: 5
	}, this);
	const own = onReact ? {
		type: "button",
		"data-glass-pick": "",
		"aria-pressed": mine,
		onPointerEnter: () => setNear(true),
		onFocus: () => setNear(true),
		onClick: () => onReact(emoji),
		className: `relative cursor-pointer before:absolute before:-inset-y-2 before:inset-x-0 hover:brightness-95 dark:hover:brightness-110 ${look} ${PRESS} transition-[background-color,scale,filter]! ${FOCUS}`
	} : { className: look };
	const what = onReact ? "button" : "span";
	if (!label) return (0, import_react.createElement)(what, {
		ref: pill,
		...own
	}, face);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		controller: tips,
		payload: label,
		ref: pill,
		...own,
		render: ({ "aria-describedby": _, type, ...props }) => (0, import_react.createElement)(what, onReact ? {
			type,
			...props
		} : props),
		children: face
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 428,
		columnNumber: 5
	}, this);
}
/** The row of them: the ones that stay move up as one comes or goes. Its room opens for the first that comes later, and closes as the last one goes. */
function Reactions({ list, lands, me, plain, onReact }) {
	const some = list.length > 0;
	const [there, setThere] = (0, import_react.useState)(some);
	if (some && !there) setThere(true);
	return there ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReactionRow, {
		list,
		lands,
		me,
		plain,
		onReact,
		onGone: () => setThere(false)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 439,
		columnNumber: 18
	}, this) : null;
}
function ReactionRow({ list, lands, me, plain, onReact, onGone }) {
	const row = (0, import_react.useRef)(null);
	const came = (0, import_react.useRef)(lands);
	const some = list.length > 0;
	useComings(row, { lands: true });
	(0, import_react.useLayoutEffect)(() => {
		const el = row.current;
		const room = [{
			height: "0px",
			marginTop: "0px",
			marginBottom: "0px"
		}, { height: "24px" }];
		if (some) {
			if (came.current && el && !still()) el.animate(room, SLIDE);
			came.current = false;
			return;
		}
		const run = el?.animate(still() ? { height: ["24px", "24px"] } : room.reverse(), {
			...SLIDE,
			duration: 150,
			fill: "forwards"
		});
		run?.finished.then(onGone, () => {});
		return () => run?.cancel();
	}, [some]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: row,
		className: `pointer-events-none relative z-1 flex w-full flex-wrap gap-1 px-2.5 *:pointer-events-auto ${me ? "justify-end" : ""} ${plain ? "" : "-mt-1.5 mb-1"}`,
		children: list.map((one) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reaction, {
			...one,
			lands,
			onReact
		}, one.emoji, false, {
			fileName: _jsxFileName,
			lineNumber: 465,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 463,
		columnNumber: 5
	}, this);
}
/** What is said of its way, in the place of something else said before (`comes`): it rises in, as a label that changes. */
function Word({ comes, children, ...rest }) {
	const [came] = (0, import_react.useState)(comes);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-in": came ? "" : void 0,
		...rest,
		children: [came && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 476,
			columnNumber: 16
		}, this), children]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 475,
		columnNumber: 5
	}, this);
}
/** What each side has where. */
var SIDE = {
	them: {
		row: "grid-cols-[auto_minmax(0,1fr)]",
		avatar: "col-start-1 me-2",
		main: "col-start-2",
		items: "items-start",
		tray: "start-0 [@media(hover:hover)]:start-full [@media(hover:hover)]:ps-2",
		fill: `${PLATE} ${INK}`
	},
	me: {
		row: "grid-cols-[minmax(0,1fr)_auto]",
		avatar: "col-start-2 ms-2",
		main: "col-start-1",
		items: "items-end [&_[data-glass-attachments]]:justify-end",
		tray: "end-0 flex-row-reverse [@media(hover:hover)]:end-full [@media(hover:hover)]:pe-2",
		fill: PICKED
	}
};
/**
* Where there is a pointer the actions stand beside the bubble, which leaves them the room. Where there is
* none they lie on Marker's frosted pill over it, once it was tapped (which gives it the focus).
*/
var TRAY = "invisible absolute bottom-full z-1 mb-1 flex w-max items-center gap-1 p-1 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within/message:visible group-focus-within/message:opacity-100 starting:opacity-0! [@media(hover:hover)]:inset-y-0 [@media(hover:hover)]:mb-0 [@media(hover:hover)]:border-0! [@media(hover:hover)]:bg-transparent! [@media(hover:hover)]:p-0 [@media(hover:hover)]:shadow-none! [@media(hover:hover)]:[backdrop-filter:none]! group-hover/message:visible group-hover/message:opacity-100";
function GlassMessage({ children, from = "them", variant = "bubble", name, avatar, time, status, onRetry, streaming = false, attachments, reactions, onReact, actions, joined, labels, bubbleClassName = "", className = "", onClick, onFocus, onPointerEnter, ...rest }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const body = (0, import_react.useRef)(null);
	const caret = (0, import_react.useRef)(null);
	const words = {
		...LABELS,
		...labels
	};
	const me = from === "me";
	const plain = variant === "plain";
	const s = SIDE[from];
	const author = name ?? (me ? words.me : void 0);
	const said = streaming || children != null && typeof children !== "boolean" && children !== "";
	useArriving(body, caret, streaming);
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		if (!el?.nextElementSibling?.matches(ONE)) el?.removeAttribute("data-glass-followed");
		part(el);
		part(el?.nextElementSibling);
	});
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		return () => {
			const [above, below] = [el?.previousElementSibling, el?.nextElementSibling];
			queueMicrotask(() => {
				if (el?.isConnected) return;
				above?.removeAttribute("data-glass-followed");
				part(below);
			});
		};
	}, []);
	const [near, setNear] = (0, import_react.useState)(false);
	const [reacting, setReacting] = (0, import_react.useState)(false);
	const does = !!(actions || onReact) && !streaming;
	const buttons = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [onReact && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReactButton, {
		label: words.react,
		mine: reactions?.find((one) => one.mine)?.emoji,
		me,
		open: reacting,
		setOpen: setReacting,
		onReact
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 555,
		columnNumber: 19
	}, this), actions] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 554,
		columnNumber: 5
	}, this);
	const named = near || !!reactions?.length || plain && does;
	const tips = (0, import_react.useRef)(void 0);
	if (named) tips.current ??= createTooltipController();
	const alone = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = alone.current;
		const column = el?.parentElement;
		if (!near || !el || !column) return;
		const fit = () => {
			el.style.width = "";
			const all = [...el.querySelectorAll("[data-glass-attachments]>:not([inert])")];
			const wide = Math.max(...all.map((one) => one.offsetLeft + one.offsetWidth)) - Math.min(...all.map((one) => one.offsetLeft)) + 1;
			if (wide > 0 && wide < el.offsetWidth) el.style.width = `${wide}px`;
		};
		fit();
		const size = new ResizeObserver(fit);
		size.observe(column);
		return () => size.disconnect();
	});
	const settled = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => void (settled.current = true), []);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(bubbleClassName);
	const content = {
		ref: body,
		id: `${id}-body`,
		dir: "auto",
		"data-glass-message-body": "",
		children: streaming && typeof children === "string" && !children.trim() ? "" : children
	};
	const waits = streaming && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "img",
		"aria-label": words.typing,
		className: "hidden h-5 items-center gap-1 peer-empty:flex",
		children: [
			0,
			1,
			2
		].map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-glass-typing": "",
			className: "size-2 rounded-full bg-current",
			style: { animationDelay: `${i * .16}s` }
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 599,
			columnNumber: 11
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 597,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: caret,
		"aria-hidden": true,
		hidden: true,
		className: `pointer-events-none absolute top-0 left-0 w-0.5 rounded-full ${plain ? "bg-[#0088ff]" : "bg-current"}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 602,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 596,
		columnNumber: 5
	}, this);
	const tray = does && !plain && near && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `rounded-full border border-black/8 bg-white/75 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md backdrop-saturate-150 dark:border-white/8 dark:bg-[#2c2d31]/75 [[data-glass-tone=light]_&]:border-black/8 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:border-white/8 [[data-glass-tone=dark]_&]:bg-[#2c2d31]/75 ${TRAY} ${s.tray} ${reacting ? "visible! opacity-100!" : ""}`,
		children: [buttons, time && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-glass-message-when": "",
			className: `px-1 text-xs whitespace-nowrap tabular-nums text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
			children: time
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 611,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 608,
		columnNumber: 5
	}, this);
	const ring = "relative max-w-full rounded-[20px] outline-offset-2 outline-[#3291FF] group-focus-visible/message:outline-2";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tips, {
		value: tips.current,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: root,
			role: "article",
			"aria-labelledby": author ? `${id}-name` : void 0,
			"aria-describedby": said ? `${id}-body` : void 0,
			"aria-busy": streaming || void 0,
			tabIndex: does ? 0 : onRetry ? -1 : void 0,
			"data-glass-message": from,
			"data-glass-plain": plain ? "" : void 0,
			"data-glass-author": author,
			"data-glass-joined": joined,
			"data-glass-apart": joined === false ? "" : void 0,
			onPointerEnter: (event) => {
				onPointerEnter?.(event);
				setNear(true);
			},
			onFocus: (event) => {
				onFocus?.(event);
				setNear(true);
			},
			onClick: (event) => {
				onClick?.(event);
				if (does && !plain && !event.currentTarget.contains(document.activeElement)) event.currentTarget.focus({ preventScroll: true });
			},
			className: `group/message relative grid scroll-my-2 text-[15px] leading-5 outline-none ${s.row} ${INK} ${className}`,
			...rest,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
					href: "glass-message",
					precedence: "default",
					children: MESSAGE_CSS
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 649,
					columnNumber: 9
				}, this),
				avatar && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-message-avatar": "",
					className: `flex ${plain ? "row-span-2 row-start-1" : "row-start-2 items-end"} ${s.avatar}`,
					children: avatar
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 653,
					columnNumber: 11
				}, this),
				author && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					id: `${id}-name`,
					"data-glass-message-name": "",
					className: me ? "sr-only" : `row-start-1 text-[13px] leading-5 font-medium ${plain ? "" : `mb-0.5 ps-3.5 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`} ${s.main}`,
					children: author
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 658,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `row-start-2 flex min-w-0 flex-col gap-1 ${s.main} ${s.items} ${plain ? "" : does ? "max-w-[85%] [@media(hover:hover)]:max-w-[min(85%,max(60%,100%-7.5rem))]" : "max-w-[85%]"} ${me ? "justify-self-end" : ""}`,
					children: [
						attachments && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							ref: said ? void 0 : alone,
							className: said ? "contents" : ring,
							children: [attachments, !said && tray]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 664,
							columnNumber: 13
						}, this),
						said && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `${ring} ${plain ? "w-full outline-offset-8" : ""}`,
							children: [plain ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassProse, {
									asChild: true,
									className: `peer text-wrap! [&_:is(h1,h2,h3,h4)]:text-wrap! ${typeof children === "string" ? "whitespace-pre-wrap" : ""} ${bubbleClassName}`,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { ...content }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 674,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 673,
									columnNumber: 19
								}, this), waits]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 672,
								columnNumber: 17
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-glass-message-bubble": "",
								"data-glass-tone": from === "me" && !has("bg") ? "dark" : void 0,
								className: `max-w-full px-3.5 py-2 ${has("w") ? "" : "w-fit has-[>div>.peer>.w-full]:before:block has-[>div>.peer>.w-full]:before:h-0 has-[>div>.peer>.w-full]:before:w-80 has-[>div>.peer>.w-full]:before:max-w-full"} ${has("bg") ? "" : s.fill} ${bubbleClassName}`,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										...content,
										className: "peer whitespace-pre-wrap wrap-anywhere"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 682,
										columnNumber: 21
									}, this), waits]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 681,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 680,
								columnNumber: 17
							}, this), tray]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 670,
							columnNumber: 13
						}, this),
						plain && !!(actions || onReact) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-glass-message-actions": "",
							className: "flex min-h-8 items-center gap-1 pt-1",
							children: !streaming && buttons
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 692,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 662,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `row-start-3 flex min-w-0 flex-col ${s.main} ${s.items}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reactions, {
						list: reactions ?? [],
						lands: settled.current,
						me,
						plain,
						onReact
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 698,
						columnNumber: 11
					}, this), (time || status) && !streaming && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-glass-message-meta": "",
						"data-glass-keep": status === "failed" ? "" : void 0,
						className: `flex-wrap items-center gap-x-1 text-xs leading-5 tabular-nums ${plain ? "" : "px-3.5"} text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
						children: [status === "failed" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Word, {
							comes: settled.current,
							role: "alert",
							className: `flex items-center gap-1 font-medium ${TONE.red.text}`,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
								name: "error",
								className: "size-3.5"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 703,
								columnNumber: 19
							}, this), words.failed]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 702,
							columnNumber: 17
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [status && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Word, {
							comes: settled.current,
							className: "inline-block font-medium",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: words[status] }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 710,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 709,
							columnNumber: 21
						}, this), time && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: time }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 713,
							columnNumber: 28
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 707,
							columnNumber: 17
						}, this), status === "failed" && onRetry && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarkerAction, {
							className: "ms-1",
							onClick: () => {
								root.current?.focus({ preventScroll: true });
								onRetry();
							},
							children: words.retry
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 717,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 700,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 697,
					columnNumber: 9
				}, this),
				named && tips.current && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tip, {
					controller: tips.current,
					near
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 731,
					columnNumber: 35
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 621,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 620,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassMessageAction as n, GlassMessage as t };
