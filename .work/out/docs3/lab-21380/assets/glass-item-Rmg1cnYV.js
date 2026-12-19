import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { C as LINE, G as TONE, Ot as still, R as ROW_CORNERS, V as SLIDE, a as EASE, bt as ownWidth, d as FOCUS_INSIDE, g as Glyph, gt as onlyChild, xt as ownsTap } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { r as slideMark } from "./glass-listbox-DnQ1YnyE.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as FOLD } from "./glass-alert-ZK55O8LC.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { a as GlassMenuItem, l as GlassMenuSeparator, m as GlassMenuTrigger, r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
//#region src/components/liquid-glass/glass-item.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-item.tsx";
var SIZE = {
	sm: {
		row: "min-h-10 gap-2.5 px-3 text-[13px] leading-[18px]",
		body: "gap-2.5 py-[7px]",
		line: "-mt-[7px] -me-[calc(100%+--spacing(2.5))]",
		second: "text-xs leading-4",
		media: "[&>svg]:size-4"
	},
	md: {
		row: "min-h-12 gap-3 px-3.5 text-[15px] leading-5",
		body: "gap-3 py-[9px]",
		line: "-mt-[9px] -me-[calc(100%+--spacing(3))]",
		second: "text-[13px] leading-[18px]",
		media: "[&>svg]:size-5"
	},
	lg: {
		row: "min-h-14 gap-3.5 px-4 text-[17px] leading-6",
		body: "gap-3.5 py-2.5",
		line: "-mt-2.5 -me-[calc(100%+--spacing(3.5))]",
		second: "text-sm leading-5",
		media: "[&>svg]:size-6"
	}
};
/**
* The hairline over a row, from where its words start: an element that takes no room beside them (`line`),
* since a border or a shadow would run round the row's corners. It gives way on either side of a row that
* is filled, under the pointer or because it is chosen.
*/
var HAIRLINE = `pointer-events-none h-px w-full shrink-0 self-start opacity-0 ${LINE} [[data-glass-item-row]:not(:first-child)_&]:opacity-100 [[data-glass-item-row][data-selected]_&]:opacity-0! [[data-glass-item-row][data-selected]+*_&]:opacity-0! [[data-glass-item-row][data-pressable]:hover_&]:opacity-0! [[data-glass-item-row][data-pressable]:hover+*_&]:opacity-0!`;
/** What is pressed: the title, spread under all of the row. */
var PRESSED = "block w-full rounded-[inherit] text-start outline-none before:absolute before:inset-0 before:rounded-[inherit] before:transition-[background-color] before:duration-150 focus-visible:before:outline-2 focus-visible:before:-outline-offset-2 focus-visible:before:outline-[#3291FF]";
/** (`{note && …}` may leave a `false`: that is no word, and 0 is one.) */
var isWord = (node) => node != null && typeof node !== "boolean" && node !== "";
var Group = (0, import_react.createContext)(null);
/** A button under the row, and the room round it (px). */
var BUTTON = 64;
var GAP = 6;
/** A finger that has gone this far (px) is a swipe, or a scroll. */
var SLOP = 8;
/** Drawn past this share of its width, and well past the buttons, the row runs the first action when it is let go. */
var FULL = .55;
/** Let go, it goes to its place in this time (ms), or off to the side. */
var SETTLE = SLIDE.duration;
var LEAVE = 150;
var OUT = "cubic-bezier(0.23,1,0.32,1)";
var takes = ({ removes, tone }) => removes ?? tone === "red";
var isPromise = (value) => typeof value?.then === "function";
/** The row that takes the place of one that goes: the next, or the one before it. (Not one that is on its way out too.) */
var nextTo = (row) => {
	for (const way of ["nextElementSibling", "previousElementSibling"]) for (let one = row[way]; one; one = one[way]) if (!one.inert) return one;
	return null;
};
/** The focus goes from a row that is not to be seen any more to the one that takes its place: to its title, or from a menu to its menu. It says where. */
var handOn = (next, had) => {
	const [press, more] = ["[data-glass-item-press]", "[data-glass-item-more]"].map((what) => next?.querySelector(what));
	const to = had?.hasAttribute("data-glass-item-press") ? press ?? more : more ?? press;
	to?.focus();
	return to;
};
/** Whether any of a row is in sight. (One that a list over hundreds takes out as it is scrolled away is not lost, and leaves no place to fold.) */
var inSight = (row) => {
	const { top, bottom } = row.getBoundingClientRect();
	if (bottom <= 0 || top >= window.innerHeight) return false;
	for (let box = row.parentElement; box; box = box.parentElement) {
		if (getComputedStyle(box).overflowY === "visible") continue;
		const edge = box.getBoundingClientRect();
		if (bottom <= edge.top || top >= edge.bottom) return false;
	}
	return true;
};
/**
* When a row folds that your list has lost: when something was asked of it, from its menu or its tray, no longer ago
* than this (ms), counted from the answer where `onSelect` returns a Promise. Lost at any other time (a filter,
* another page) it is simply gone.
*/
var SOON = 2500;
/** Runs an action and notes when. A Promise that fails is heard once, as one that nobody waits for would be. */
var ask = (asked, action) => {
	asked.current = performance.now();
	const work = action.onSelect();
	if (isPromise(work)) {
		asked.current = Infinity;
		Promise.resolve(work).finally(() => asked.current = performance.now());
	}
	return work;
};
/** An element, and what it stands in and between. */
var placeOf = (el) => ({
	el,
	list: el.parentElement,
	before: el.previousElementSibling,
	after: el.nextElementSibling
});
/** A row, or in a group the element of yours that holds nothing but that row: it goes with it. */
var wholeOf = (row) => {
	const list = row.hasAttribute("data-glass-item-row") && row.parentElement?.closest("ul");
	let whole = row;
	while (list && whole.parentElement && whole.parentElement !== list && whole.parentElement.querySelectorAll("[data-glass-item-row]").length === 1) whole = whole.parentElement;
	return whole;
};
/** What React has taken out of the page is put back where it stood, out of reach, and the row folds in it. It says whether it could. */
function foldAway(row, { el, list, before, after }, then) {
	if (!list?.isConnected) return false;
	if (after?.parentElement === list) after.before(el);
	else if (before?.parentElement === list) before.after(el);
	else if (!before && !after && !list.childElementCount) list.append(el);
	else return false;
	el.inert = row.inert = true;
	row.offsetHeight;
	row.setAttribute("data-folded", "");
	followGlass(document.body);
	setTimeout(() => {
		el.remove();
		then();
	}, SETTLE);
	return true;
}
/** The panel gets lower as a row folds, over a page that stands still. */
var SLACK = {
	y: 48,
	fixedWidth: true
};
/**
* The row under a finger. Vertical ways are the page's (`touch-action: pan-y`); a sideways one draws the
* row towards its start, and the tray at its end is as wide as what it leaves free: the buttons share that,
* so they grow out of the edge. (The tray's width is the one thing laid out on the way: a box of its own
* that nothing else goes by.) `inside` holds both; `run` in what it returns is a press on a button.
*/
function useSwipe(inside, row, tray, actions, asked) {
	const latest = (0, import_react.useRef)(actions);
	(0, import_react.useLayoutEffect)(() => {
		latest.current = actions;
	});
	const on = !!actions?.length;
	const [open, setOpen] = (0, import_react.useState)(false);
	const run = (0, import_react.useRef)(() => {});
	/** A server is asked, and the row is out of sight until it has answered, also if it is turned off meanwhile. */
	const asks = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const box = inside.current;
		const item = box?.parentElement;
		const el = row.current;
		const under = tray.current;
		if (!on || !box || !item || !el || !under) return;
		const page = new AbortController();
		const { signal } = page;
		const spend = ownsTap(box);
		let x = 0;
		let drag = null;
		/** The click that ends a swipe, or closes the row, is no press on it. */
		let spent = false;
		/** On its way out: what is still to be run. */
		let leaving = null;
		let timer = 0;
		const way = () => getComputedStyle(box).direction === "rtl" ? 1 : -1;
		const most = () => (latest.current?.length ?? 0) * 70 + GAP;
		const write = (to, time = 0, curve = SLIDE.easing) => {
			x = to;
			const ms = still() ? 0 : time;
			el.style.transition = ms ? `translate ${ms}ms ${curve}` : "none";
			under.style.transition = ms ? `width ${ms}ms ${curve}` : "none";
			el.style.translate = `${way() * to}px`;
			under.style.width = `${to}px`;
		};
		const arm = (ready) => under.toggleAttribute("data-ready", ready);
		const rest = (to) => {
			arm(false);
			write(to, SETTLE);
			setOpen(to > 0);
		};
		const back = () => {
			item.removeAttribute("data-folded");
			followGlass(document.body);
			rest(0);
		};
		/** Out of reach as long as it is out of sight. Where the focus was in it, the next row has it, and gives it back. */
		const wait = (work) => {
			const had = item.contains(document.activeElement) ? document.activeElement : null;
			asks.current = true;
			item.setAttribute("data-folded", "");
			item.inert = true;
			item.hidden = still();
			const now = had && handOn(nextTo(item), had);
			const settled = () => window.setTimeout(() => {
				asks.current = false;
				item.inert = item.hidden = false;
				if (!item.isConnected) return;
				back();
				if (had && document.activeElement === (now ?? document.body)) had.focus({ preventScroll: true });
			}, 100);
			work.then(settled, settled);
		};
		run.current = (index) => {
			const action = latest.current?.[index];
			if (asks.current) return;
			if (!action || action.disabled || leaving) return rest(0);
			if (!takes(action)) {
				rest(0);
				ask(asked, action);
				return;
			}
			setOpen(false);
			leaving = () => {
				leaving = null;
				return ask(asked, action);
			};
			const fold = () => {
				item.setAttribute("data-folded", "");
				followGlass(document.body);
				timer = window.setTimeout(() => {
					timer = window.setTimeout(back, 100);
					const work = leaving?.();
					if (!isPromise(work)) return;
					clearTimeout(timer);
					wait(work);
				}, SETTLE);
			};
			if (still()) return fold();
			write(box.offsetWidth, LEAVE, OUT);
			timer = window.setTimeout(fold, 110);
		};
		const move = (event) => {
			if (!drag || event.pointerId !== drag.id) return;
			const dx = (event.clientX - drag.x) * way();
			if (!drag.moves) {
				const dy = event.clientY - drag.y;
				if (Math.hypot(dx, dy) < SLOP) return;
				if (Math.abs(dy) >= Math.abs(dx) || dx < 0 && !drag.at) return void (drag = null);
				drag.moves = true;
				box.style.overflow = "";
				drag.x = event.clientX;
				spent = true;
				el.setPointerCapture(event.pointerId);
				getGlassEngine()?.dim(event.pointerId);
				return;
			}
			const to = Math.min(box.offsetWidth, Math.max(0, drag.at + dx));
			write(to);
			drag.seen = [...drag.seen.filter(({ time }) => event.timeStamp - time < 80), {
				time: event.timeStamp,
				x: to
			}];
			arm(to > Math.max(most() + BUTTON / 2, box.offsetWidth * FULL) && !latest.current?.[0].disabled);
		};
		const up = (event) => {
			if (!drag || event.pointerId !== drag.id) return;
			const { moves, at, seen, button } = drag;
			drag = null;
			if (spent) spend();
			if (event.type === "pointercancel") return moves ? rest(at ? most() : 0) : void 0;
			if (!moves) return at && !button ? rest(0) : void 0;
			if (under.hasAttribute("data-ready")) return run.current(0);
			const [first, last] = [seen[0], seen[seen.length - 1]];
			const speed = last && last.time > first.time && event.timeStamp - last.time < 80 ? (last.x - first.x) / (last.time - first.time) : 0;
			rest(x + speed * 120 > most() / 2 ? most() : 0);
		};
		box.addEventListener("pointerdown", (event) => {
			spent = false;
			if (event.pointerType === "mouse" || !event.isPrimary || leaving) return;
			const at = Math.abs(parseFloat(getComputedStyle(el).translate)) || 0;
			const button = under.contains(event.target);
			drag = {
				id: event.pointerId,
				x: event.clientX,
				y: event.clientY,
				at,
				button,
				moves: false,
				seen: []
			};
			spent = at > 0 && !button;
		}, {
			signal,
			passive: true
		});
		box.addEventListener("pointermove", move, {
			signal,
			passive: true
		});
		window.addEventListener("touchmove", (event) => drag?.moves && event.stopPropagation(), {
			signal,
			capture: true,
			passive: true
		});
		for (const end of ["pointerup", "pointercancel"]) box.addEventListener(end, up, {
			signal,
			passive: true
		});
		box.addEventListener("click", (event) => {
			if (!spent || !event.detail) return;
			spent = false;
			event.preventDefault();
			event.stopPropagation();
		}, {
			signal,
			capture: true
		});
		document.addEventListener("pointerdown", (event) => x > 0 && !leaving && !box.contains(event.target) && rest(0), {
			signal,
			capture: true,
			passive: true
		});
		document.addEventListener("keydown", (event) => event.key === "Escape" && x > 0 && !leaving && rest(0), { signal });
		return () => {
			page.abort();
			clearTimeout(timer);
			const work = leaving?.();
			if (isPromise(work) && item.isConnected) wait(work);
			if (!item.inert) item.removeAttribute("data-folded");
			arm(false);
			for (const part of [el, under]) part.removeAttribute("style");
			setOpen(false);
		};
	}, [
		on,
		inside,
		row,
		tray,
		asked
	]);
	return {
		open,
		run
	};
}
/**
* The ground of the one chosen row comes from where the last one's was, as in Tree View and Sidebar. Where
* several are chosen each has its own at once. (A row that can be drawn aside is cut: not while its ground comes in.)
*/
function useGround(list) {
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		if (!el) return;
		let on = null;
		let slide;
		const look = (slides) => {
			const chosen = [...el.querySelectorAll("[data-glass-item-row][data-selected]")].filter((row) => row.closest("ul") === el);
			const mark = chosen.length === 1 ? chosen[0].querySelector("[data-glass-item-ground]") : null;
			if (mark && on && mark !== on && slides && on.isConnected && !still()) {
				slide = slideMark(mark, on, slide);
				const cut = mark.closest("[data-glass-item-cut]");
				if (cut) {
					cut.style.overflow = "visible";
					slide.onfinish = slide.oncancel = () => void (cut.style.overflow = "");
				}
			}
			on = mark;
		};
		look(false);
		const watch = new MutationObserver((changes) => look(changes.some((change) => change.type === "attributes")));
		watch.observe(el, {
			subtree: true,
			childList: true,
			attributeFilter: ["data-selected"]
		});
		return () => watch.disconnect();
	}, [list]);
}
/** The middle of the three dots, 24 px off the menu they open and 16 px in from its end: its glass grows out of there. (In the menu, so a row whose menu is closed has none.) */
function Point() {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "pointer-events-none absolute -top-12 -left-10 size-12 [translate:var(--transform-origin)] group-data-[side=top]/glass:top-0 rtl:-left-2",
		children: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			bare: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 446,
			columnNumber: 17
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 445,
		columnNumber: 5
	}, this);
}
function GlassItem({ title, description, media, meta, actions, href, target, rel, onClick, asChild = false, children, size: ownSize, selected, disabled = false, swipeActions, moreLabel = "More", className = "", ...rest }) {
	const group = (0, import_react.useContext)(Group);
	const id = (0, import_react.useId)();
	const s = SIZE[ownSize ?? group?.size ?? "md"];
	const quiet = disabled ? "" : "text-current/70";
	const root = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const row = (0, import_react.useRef)(null);
	const tray = (0, import_react.useRef)(null);
	const swipes = !!swipeActions?.length;
	const inMenu = [...swipeActions ?? []].sort((a, b) => Number(a.tone === "red") - Number(b.tone === "red"));
	/** When something was last asked of it. */
	const asked = (0, import_react.useRef)(-Infinity);
	const { open, run } = useSwipe(inside, row, tray, disabled ? void 0 : swipeActions, asked);
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		return () => {
			if (!el) return;
			const had = document.activeElement;
			const places = [wholeOf(el), el].map(placeOf);
			const next = nextTo(places[0].el) ?? nextTo(el);
			const folds = performance.now() - asked.current < SOON && !el.hasAttribute("data-folded") && inSight(el);
			const aside = folds ? [{
				part: row.current,
				what: "translate"
			}, {
				part: tray.current,
				what: "width"
			}].map((one) => ({
				...one,
				from: one.part ? getComputedStyle(one.part)[one.what] : ""
			})) : [];
			queueMicrotask(() => {
				if (el.isConnected) return;
				if (el.contains(had) && next) handOn(next, had);
				const lost = () => document.activeElement === document.body || !had?.closest("[data-glass-toast]") && !!document.activeElement?.closest("[data-glass-toast]");
				const back = () => had !== document.body && lost() && next?.isConnected && handOn(next, null);
				const place = places.find((one) => !one.el.isConnected);
				if (folds && place && foldAway(el, place, back)) {
					if (!still()) {
						for (const { part, what, from } of aside) if (parseFloat(from)) part?.animate({ [what]: [from, "0px"] }, SLIDE);
					}
				} else if (asked.current > -Infinity) setTimeout(back, SETTLE);
			});
		};
	}, []);
	const goes = asChild || href !== void 0;
	const described = [isWord(description) && `${id}-about`, isWord(meta) && `${id}-meta`].filter(Boolean).join(" ") || void 0;
	const pressed = {
		id: `${id}-title`,
		"data-glass-item-press": "",
		"data-glass-item": disabled ? void 0 : "",
		"aria-describedby": described,
		"aria-current": goes && selected ? "true" : void 0,
		className: `${PRESSED} ${disabled ? "cursor-not-allowed" : `cursor-pointer ${selected ? "hover:before:bg-current/5 active:before:bg-current/5" : "hover:before:bg-current/10 active:before:bg-current/10"}`}`
	};
	const off = disabled ? {
		"aria-disabled": true,
		role: "link",
		tabIndex: -1,
		onClick: (event) => event.preventDefault()
	} : void 0;
	let main = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		id: `${id}-title`,
		children: title
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 524,
		columnNumber: 14
	}, this);
	if (asChild) {
		const child = onlyChild(children);
		const press = (event) => {
			child.props.onClick?.(event);
			onClick?.(event);
		};
		main = (0, import_react.cloneElement)(child, {
			...pressed,
			onClick: press,
			...off,
			className: `${pressed.className} ${child.props.className ?? ""}`
		}, title);
	} else if (goes) main = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
		href: disabled ? void 0 : href,
		target,
		rel,
		onClick,
		...pressed,
		...off,
		children: title
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 534,
		columnNumber: 7
	}, this);
	else if (onClick) main = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		disabled,
		"aria-pressed": selected,
		onClick,
		...pressed,
		children: title
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 541,
		columnNumber: 7
	}, this);
	const dim = disabled ? "opacity-40" : "";
	const ground = selected !== void 0 && !/(^|\s)!?bg-/.test(className);
	const ends = group?.variant === "panel" ? ROW_CORNERS : "rounded-2xl";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : swipes ? "rounded-[inherit]" : ends;
	const content = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		ground && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			"data-glass-item-ground": "",
			className: `pointer-events-none absolute inset-0 -z-1 rounded-[inherit] forced-colors:outline-2 forced-colors:outline-solid forced-colors:-outline-offset-2 forced-colors:outline-[Highlight] bg-current/10 ${selected ? "" : "opacity-0"}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 555,
			columnNumber: 18
		}, this),
		media && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `pointer-events-none relative z-1 flex shrink-0 items-center [&_:is(a,button,input,label,select)]:pointer-events-auto ${s.media} ${dim}`,
			children: media
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 557,
			columnNumber: 17
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `flex min-w-0 flex-1 items-center self-stretch rounded-[inherit] ${actions || isWord(meta) ? "flex-wrap" : ""} ${s.body}`,
			children: [
				group && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `${HAIRLINE} ${s.line}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 559,
					columnNumber: 19
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `${actions ? "min-w-[min(100%,7rem)]" : isWord(meta) ? swipes ? "min-w-[min(100%,3.5rem)]" : "min-w-[min(100%,5rem)]" : "min-w-0"} flex-1 rounded-[inherit] ${selected ? "font-semibold" : "font-medium"} text-pretty wrap-break-word ${dim}`,
					children: [
						main,
						isWord(description) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							id: `${id}-about`,
							className: `font-normal ${s.second} ${quiet}`,
							children: description
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 564,
							columnNumber: 13
						}, this),
						!asChild && children && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative mt-1.5 font-normal",
							children
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 568,
							columnNumber: 36
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 561,
					columnNumber: 9
				}, this),
				isWord(meta) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					id: `${id}-meta`,
					className: `flex max-w-[max(50%,8rem)] shrink-0 items-center gap-1.5 text-end tabular-nums [&>svg]:size-4 [&>svg]:shrink-0 ${s.second} ${disabled ? dim : quiet}`,
					children: meta
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 571,
					columnNumber: 11
				}, this),
				actions && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative z-1 -my-1 flex shrink-0 items-center gap-2",
					children: actions
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 576,
					columnNumber: 21
				}, this),
				swipes && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						variant: "bare",
						iconOnly: true,
						id: `${id}-more`,
						"data-glass-item-more": "",
						"aria-label": moreLabel,
						"aria-labelledby": `${id}-more ${id}-title`,
						disabled,
						className: "z-1 -my-1.5 -me-2 data-[open]:opacity-100 not-any-pointer-fine:not-focus-visible:not-data-open:sr-only",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "more" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 591,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 580,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 579,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
					align: "end",
					behind: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Point, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 594,
						columnNumber: 51
					}, this),
					children: inMenu.map((action, i) => [i > 0 && action.tone === "red" && inMenu[i - 1].tone !== "red" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, "line", false, {
						fileName: _jsxFileName,
						lineNumber: 597,
						columnNumber: 83
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, {
						destructive: action.tone === "red",
						disabled: action.disabled,
						onSelect: () => void ask(asked, action),
						children: [action.icon, action.label]
					}, swipeActions?.indexOf(action), true, {
						fileName: _jsxFileName,
						lineNumber: 598,
						columnNumber: 17
					}, this)])
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 594,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 578,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 558,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 554,
		columnNumber: 5
	}, this);
	const look = `relative isolate flex min-w-0 items-center ${corners} ${s.row} ${className}`;
	const Root = group ? "li" : "div";
	const own = {
		ref: root,
		"data-glass-item-row": group ? "" : void 0,
		"data-selected": selected ? "" : void 0,
		"data-disabled": disabled ? "" : void 0,
		"data-pressable": !disabled && (goes || onClick) ? "" : void 0,
		...rest
	};
	if (!swipes) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Root, {
		...own,
		className: look,
		children: content
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 614,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Root, {
		...own,
		className: `${FOLD} ${ends}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: inside,
			"data-glass-item-cut": "",
			className: "relative min-h-0 overflow-clip rounded-[inherit]",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: tray,
				inert: !open,
				className: "group/tray absolute inset-y-0 end-0 flex w-0 touch-pan-y touch-pinch-zoom flex-row-reverse gap-1.5 overflow-clip py-1.5 ps-1.5 pe-1.5 contain-strict",
				children: swipeActions.map((action, i) => {
					const tone = TONE[action.tone ?? "neutral"];
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						"data-glass-pick": "",
						"aria-label": action.label,
						disabled: action.disabled,
						onClick: () => run.current(i),
						className: `relative grid min-w-0 flex-1 basis-0 cursor-pointer place-items-center overflow-clip rounded-full transition-[flex-grow,opacity,scale] ${EASE} motion-safe:active:scale-[0.97] disabled:opacity-40 [&_svg]:relative [&_svg]:size-[18px] [&_svg]:shrink-0 ${(action.tone ?? "neutral") === "neutral" ? "bg-current/10" : tone.wash} ${tone.text} ${FOCUS_INSIDE} ${i ? "group-data-ready/tray:grow-0 group-data-ready/tray:opacity-0" : ""}`,
						children: [!i && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: `absolute inset-0 opacity-0 transition-opacity duration-150 group-data-ready/tray:opacity-100 ${tone.solid} ${(action.tone ?? "neutral") === "neutral" ? "[[data-glass-tone=light]_&]:bg-neutral-900 [[data-glass-tone=dark]_&]:bg-white" : ""}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 637,
							columnNumber: 24
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `relative grid transition-[color] duration-150 ${i ? "" : `group-data-ready/tray:text-white ${(action.tone ?? "neutral") === "neutral" ? "dark:group-data-ready/tray:text-neutral-900 [[data-glass-tone=light]_&]:group-data-ready/tray:text-white [[data-glass-tone=dark]_&]:group-data-ready/tray:text-neutral-900" : ""}`}`,
							children: action.icon
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 638,
							columnNumber: 17
						}, this)]
					}, i, true, {
						fileName: _jsxFileName,
						lineNumber: 626,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 621,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: row,
				className: `${look} touch-pan-y touch-pinch-zoom`,
				children: content
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 643,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 620,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 619,
		columnNumber: 5
	}, this);
}
/** Rows that belong together, a hairline between them from where their words start. Name it with an `aria-label` or by the heading over it. */
function GlassItemGroup({ children, variant = "panel", size = "md", className = "", style, ...rest }) {
	const shape = (0, import_react.useMemo)(() => ({
		size,
		variant
	}), [size, variant]);
	const rows = (0, import_react.useRef)(null);
	useGround(rows);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	const width = ownWidth(className) ? "" : "w-full";
	const list = (look) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		ref: rows,
		role: "list",
		className: `flex min-w-0 flex-col ${look}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group.Provider, {
			value: shape,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 661,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 660,
		columnNumber: 5
	}, this);
	if (variant === "panel") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		slack: SLACK,
		style,
		className: `min-w-0 has-[>ul:empty]:hidden ${width} ${className}`,
		children: list("p-1.5")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 666,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		style,
		className: `min-w-0 ${width} ${className}`,
		children: list(has("p") || has("px") ? "" : "p-1.5")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 671,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassItemGroup as n, GlassItem as t };
