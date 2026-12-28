import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { U as SPRING, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles, i as GlassReveal, l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { c as ProseStyles } from "./glass-typography-j6ZTqK7y.js";
import { n as createScrollAreaController, t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/components/liquid-glass/glass-message-scroller.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-message-scroller.tsx";
var MESSAGE = "[data-glass-message]";
var DAY = "[data-glass-marker=sticky]";
/** What a conversation is made of: its messages, its marks, and what else stands right in it. */
var OURS = `${MESSAGE},[data-glass-marker]`;
var ITEMS = `${OURS},:scope>:not(${OURS},:has(${MESSAGE}))`;
/** The button comes once the end is this far away (px), or as soon as there is something new under it. */
var AWAY = 96;
/** Older ones are asked for this far from the start (px), so that they are there when one gets to it. */
var NEAR = 240;
/** More at once than this, or several where there was nothing, is not something that is said: a conversation that was opened. They neither land nor are they counted or read out. */
var FLOOD = 8;
/** How many of those that begin under the edge are remembered, should the first of them go too. */
var NEXT = 12;
/** And how far into a message it is looked. */
var DEEP = 12;
/** What folds is over once nothing has moved for this long (ms). */
var FOLDS = 300;
/** The room between a day at the top and the one that pushes it out (px). */
var APART = 6;
/** A day that stays at the top is not to fade there, and neither is what goes under it. */
var CLEAR_TOP = "[&>[data-glass-days]]:[--scroll-area-overflow-y-start:0px]!";
/** The place is held here alone. A browser that does it too leaves it out at the very start, and sends a smooth scroll on to where its goal was. */
var NO_ANCHOR = "[&>[data-slot=scroll-area-viewport]]:[overflow-anchor:none]";
/** Everything that is done to the page itself: it listens to the box and to what comes into it, and React is told only what it has to show. */
function createKeeper(list, control, tell) {
	const box = list.closest("[data-slot=scroll-area-viewport]");
	/** The box and its bar. */
	const area = box.parentElement;
	const still = matchMedia("(prefers-reduced-motion: reduce)");
	const all = (what) => [...list.querySelectorAll(what)];
	const top = () => box.getBoundingClientRect().top + box.clientTop;
	const gap = () => box.scrollHeight - box.clientHeight - box.scrollTop;
	/** Hidden (another tab is shown), it has no size: that is neither the start nor the end, and what was noted holds until it is seen again. */
	const isUnseen = () => !box.clientHeight;
	const isBusy = (one) => one.ariaBusy === "true";
	const isMine = (one) => one.dataset.glassMessage === "me";
	let messages = [];
	let days = [];
	/** What stands one under the other in the list: the messages, and what is yours between them. */
	let stands = [];
	/** What the top of the box cuts, from the message in to the line of text: at each step what is `cut`, and what begins under the edge. */
	let marks = [];
	let was = 0;
	/** When the box was last seen higher up than before. */
	let pushed = -Infinity;
	/** What the last correction left over: a box scrolls by whole px of the screen, and what folds takes many of them. */
	let owed = 0;
	/** What was held as something over it began to fold: it is held until that is over, though the edge cuts something else by then. */
	let kept;
	/** Whether the box is on its way, by hand or by itself. */
	let moving = false;
	/** The first of `list` that ends under `line`: they stand one under the other. */
	const firstUnder = (them, line) => {
		let from = 0;
		let to = them.length;
		while (from < to) {
			const half = from + to >> 1;
			if (them[half].getBoundingClientRect().bottom > line) to = half;
			else from = half + 1;
		}
		return them[from];
	};
	/** Writes down what stands at the top of the box. */
	const note = () => {
		const line = top();
		if (box.scrollTop < was) pushed = performance.now();
		was = box.scrollTop;
		marks = [];
		const mark = (el, { top: at, height, width } = el.getBoundingClientRect()) => ({
			el,
			at: at - line + was,
			tall: height,
			wide: width
		});
		if (kept) kept.mark = mark(kept.mark.el);
		const first = stands.indexOf(firstUnder(stands, line));
		let level = first < 0 ? [] : stands.slice(first, first + NEXT);
		while (level.length && marks.length < DEEP) {
			const here = level.map((el) => mark(el)).filter(({ tall }) => tall > 0);
			const cut = here.filter(({ at, tall }) => at < was - 1 && at + tall > was).sort((a, b) => b.wide - a.wide)[0];
			const next = here.filter(({ at }) => at >= was - 1).slice(0, NEXT);
			if (cut || next.length) marks.push({
				cut,
				next
			});
			level = cut ? [...cut.el.children] : [];
		}
	};
	/**
	* How far what one reads has been moved. The line at the edge tells, as long as it is there and as tall as it was, or
	* taller: what opens or is written under it goes down. Where it has gone, or is folding away, what stands under it tells.
	*/
	const shift = () => {
		const isThere = ({ el }) => el.isConnected && el.getClientRects().length > 0;
		const by = ({ el, at }) => el.getBoundingClientRect().top - top() + box.scrollTop - at;
		if (kept && performance.now() < kept.until && isThere(kept.mark)) {
			const moved = by(kept.mark);
			if (Math.abs(moved) >= .5) kept.until = performance.now() + FOLDS;
			return moved;
		}
		kept = void 0;
		let i = 0;
		for (; i < marks.length; i++) {
			const { cut } = marks[i];
			if (!cut || !isThere(cut)) break;
			const { height, width } = cut.el.getBoundingClientRect();
			const isLine = i === marks.length - 1;
			if (isLine && Math.abs(width - cut.wide) > .5 && Math.abs(height - cut.tall) > .5) {
				if (cut.at + cut.tall > was + box.clientHeight) return by(cut) + (was - cut.at) * (height / cut.tall - 1);
				break;
			}
			if (height < cut.tall - .5 && (isLine || getComputedStyle(cut.el).overflowY !== "visible")) break;
		}
		const line = marks.at(-1)?.cut;
		if (line && i === marks.length) return by(line);
		for (; i >= 0; i--) {
			const next = marks[i]?.next.find(isThere);
			if (!next) {
				const around = marks[i]?.cut && isThere(marks[i].cut) ? void 0 : marks[i - 1]?.cut;
				if (around && isThere(around) && around.el.getBoundingClientRect().height > was - around.at) return by(around);
				continue;
			}
			if (marks[i].cut) kept = {
				mark: next,
				until: performance.now() + FOLDS
			};
			return by(next);
		}
		const left = [...marks].reverse().find(({ cut }) => cut && isThere(cut))?.cut;
		return left ? by(left) : 0;
	};
	/**
	* Something has another size, is new or gone: what was read stands where it stood, before it is seen anywhere else. At
	* the end too, for what changes above.
	*/
	const hold = () => {
		if (isUnseen()) return;
		const at = box.scrollTop;
		const isCutShort = at < was && gap() < 1;
		const isMoved = at !== was && !isCutShort;
		if (isMoved) kept = void 0;
		if (isMoved && easing && at < was) letGo();
		if (!isMoved || easing || (moving || fingers) && Math.abs(at - was) < box.clientHeight) {
			const moved = shift();
			const goal = (isCutShort ? was : at) + moved + (at === was ? owed : 0);
			owed = 0;
			if (Math.abs(goal - at) >= .5 && (isCutShort || Math.abs(moved) > .05)) {
				box.scrollTop = goal;
				strayed = !!going;
			}
			const rest = goal - box.scrollTop;
			if (Math.abs(rest) < 1) owed = rest;
		}
		note();
	};
	/** One day at the top at a time: the next one pushes it out, and those before it are gone. */
	const push = () => {
		let i = days.length - 1;
		let next = Infinity;
		for (; i >= 0; i--) {
			const { style } = days[i];
			style.visibility = style.translate = "";
			const { top: at, bottom } = days[i].getBoundingClientRect();
			if (at <= top() + (parseFloat(getComputedStyle(days[i]).top) || 0) + .5) {
				const over = bottom + APART - next;
				if (over > 0) style.translate = `0 ${-over}px`;
				break;
			}
			next = at;
		}
		while (--i >= 0) days[i].style.visibility = "hidden";
	};
	let count = 0;
	let away = false;
	let easing = false;
	/** Whether what folds has just taken the box up. */
	const isPushed = () => performance.now() - pushed < 100;
	let unseen = false;
	let pressed = false;
	let fingers = false;
	const counted = /* @__PURE__ */ new WeakSet();
	/** Whether it keeps up with the end, or is on its way there. */
	const isWithEnd = () => control.isSticking() || easing;
	const look = () => {
		if (isUnseen()) return void (unseen = true);
		if (unseen) read();
		if (control.isSticking() && !easing && !pressed && !fingers) note();
		else hold();
		if (easing && !control.isSticking()) control.scrollToEnd();
		const far = gap();
		if (far < 2 && !isPushed()) easing = false;
		if ((isWithEnd() || far < 2) && count) tell.onNew(count = 0);
		const gone = !isWithEnd() && far > (count ? 2 : AWAY);
		if (gone !== away) tell.onAway(away = gone);
		push();
		tell.onTop(box.scrollTop);
	};
	/** What comes at the end moves the rest up smoothly. (Not under a finger, nor while a text is being marked; then, and for what only changes its size, UI SDK keeps the end in view.) */
	const follow = () => {
		if (!isWithEnd()) return;
		if (box.scrollTop < was && box.scrollTop - was < shift() - box.clientHeight) return letGo();
		hold();
		if ((!easing || isPushed()) && !pressed && !fingers && gap() >= 2) toEnd();
	};
	const seen = /* @__PURE__ */ new WeakSet();
	let filled = false;
	const say = (one) => {
		if (isMine(one)) return;
		const text = [one.querySelector("[data-glass-message-name]"), one.querySelector("[data-glass-message-body]") ?? one].map((part) => part?.innerText.trim()).filter(Boolean);
		if (text.length) tell.onSay(text.join(": "));
	};
	const add = (one) => {
		if (isWithEnd() || counted.has(one) || isMine(one)) return;
		counted.add(one);
		tell.onNew(++count);
	};
	const land = (one) => {
		one.animate([{ opacity: 0 }, { opacity: 1 }], {
			duration: 200,
			easing: "ease-out"
		});
		if (still.matches || !one.matches(MESSAGE) || "glassPlain" in one.dataset) return;
		const transformOrigin = isMine(one) === (getComputedStyle(one).direction === "ltr") ? "100% 100%" : "0 100%";
		one.animate([{
			scale: .92,
			transformOrigin
		}, {
			scale: 1,
			transformOrigin
		}], {
			duration: 600,
			easing: SPRING
		});
	};
	/** Reads again what is there. Whatever has nothing known after it has just been said. */
	const read = (first = false) => {
		unseen = isUnseen();
		const items = all(ITEMS);
		messages = items.filter((one) => one.matches(MESSAGE));
		days = items.filter((one) => one.matches(DAY));
		stands = items.filter((one) => one.matches(MESSAGE) || one.offsetHeight && /static|relative/.test(getComputedStyle(one).position));
		for (const one of sized) if (!one.isConnected) size.unobserve(one), sized.delete(one);
		for (const one of stands) if (!sized.has(one)) size.observe(one), sized.add(one);
		box.toggleAttribute("data-glass-days", days.length > 0);
		const fresh = [];
		for (let i = items.length - 1; i >= 0 && !seen.has(items[i]); i--) fresh.unshift(items[i]);
		for (const one of items) {
			if (!seen.has(one) && one.matches(MESSAGE)) reach(one, false);
			seen.add(one);
		}
		if (!(first || fresh.length > (filled ? FLOOD : 1))) {
			for (const one of fresh) {
				land(one);
				if (one.matches(MESSAGE) && !isBusy(one)) add(one);
				if (!isBusy(one)) say(one);
			}
			if (fresh.some(isMine)) toEnd();
		} else if (!filled) control.scrollToEnd({ behavior: "instant" });
		filled = items.length > 0;
		if (!!current && !current.isConnected && held && document.activeElement === document.body) goTo(messages[Math.min(at, messages.length - 1)]);
		else stop(current?.isConnected && list.contains(document.activeElement) ? current : messages.at(-1));
	};
	const watch = new MutationObserver((changes) => {
		if (changes.some(({ type, target }) => type === "childList" && !target.closest(OURS))) {
			hold();
			read();
			look();
		}
		for (const { type, target } of changes) {
			if (type !== "attributes" || !(target instanceof HTMLElement) || !target.matches(MESSAGE) || isBusy(target)) continue;
			add(target);
			say(target);
			reach(target, target === current);
		}
		follow();
	});
	let current;
	let at = 0;
	let held = false;
	let left = 0;
	/** Whether Tab stops at a message, and at the buttons that are always under it. */
	const reach = (one, by) => {
		for (const el of [one, ...one.querySelectorAll("[data-glass-message-actions] button")]) el.tabIndex = by ? 0 : -1;
	};
	const stop = (one) => {
		if (current && current !== one) reach(current, false);
		if (one) reach(one, true);
		current = one;
		at = Math.max(0, messages.indexOf(one));
	};
	/** The message the box is on its way to, by a key. */
	let going;
	let strayed = false;
	/** Whether the focus is being given by `goTo`, which sees to the scrolling itself. */
	let coming = false;
	/** UI SDK lets go of the end, and of its way there, for a turn of the wheel upwards, or a key nobody has taken: there is no other word for it. */
	const letGo = () => void box.dispatchEvent(new WheelEvent("wheel", { deltaY: -1 }));
	const bring = (one) => {
		if (isWithEnd()) letGo();
		going = one;
		move();
		one.scrollIntoView({
			block: "nearest",
			behavior: still.matches ? "instant" : "smooth"
		});
	};
	const toEnd = () => {
		going = void 0;
		easing = gap() >= 2;
		move();
		control.scrollToEnd();
	};
	const goTo = (one) => {
		if (!one) return;
		coming = true;
		one.focus({ preventScroll: true });
		coming = false;
		if (one === messages.at(-1)) toEnd();
		else bring(one);
	};
	const stops = new AbortController();
	const on = (el, name, hear, passive = true) => el.addEventListener(name, hear, {
		signal: stops.signal,
		passive,
		capture: el === window || el === area
	});
	let rest = 0;
	let frame = 0;
	const move = () => {
		moving = true;
		clearTimeout(rest);
		cancelAnimationFrame(frame);
		rest = window.setTimeout(() => {
			frame = requestAnimationFrame(() => {
				if (easing && !isUnseen() && !control.isSticking()) control.scrollToEnd();
				moving = easing = false;
				going = void 0;
				look();
			});
		}, going ? 400 : 100);
	};
	on(box, "scroll", () => {
		const again = strayed;
		strayed = false;
		look();
		move();
		if (again && !strayed && going?.isConnected) bring(going);
	});
	on(box, "keydown", (event) => {
		if (!event.defaultPrevented) stopped();
		move();
	});
	on(box, "pointerdown", (event) => {
		if (event.pointerType === "touch" || event.button !== 0) return;
		pressed = true;
		stopped();
	});
	on(area, "pointerdown", (event) => {
		if (box.contains(event.target)) return;
		pressed = true;
		stopped();
	});
	for (const name of ["pointerup", "pointercancel"]) on(window, name, () => void (pressed = false));
	const stopped = () => {
		easing = false;
		going = void 0;
	};
	on(area, "wheel", () => {
		stopped();
		move();
	});
	for (const name of [
		"touchstart",
		"touchend",
		"touchcancel"
	]) on(box, name, (event) => {
		fingers = event.touches.length > 0;
		stopped();
		move();
	});
	on(box, "touchmove", move);
	let touch = new AbortController();
	on(box, "touchstart", ({ target }) => {
		touch.abort();
		touch = new AbortController();
		for (const name of [
			"touchmove",
			"touchend",
			"touchcancel"
		]) target.addEventListener(name, (event) => void (target.isConnected || box.dispatchEvent(Object.assign(new Event(name), { touches: event.touches }))), {
			signal: touch.signal,
			passive: true
		});
	});
	on(list, "focusout", () => void (left = window.setTimeout(() => held = false)));
	on(list, "focusin", (event) => {
		clearTimeout(left);
		held = true;
		const el = event.target;
		const one = el.closest(MESSAGE);
		if (one && one !== current) stop(one);
		if (el !== messages.at(-1) && isWithEnd() && !coming && !pressed && !fingers && el.matches(":focus-visible") && (box.scrollTop < was - 1 || el.getBoundingClientRect().top < top())) {
			letGo();
			stopped();
			move();
			el.scrollIntoView({
				block: "nearest",
				behavior: "instant"
			});
		}
	});
	on(list, "keydown", (event) => {
		const from = messages.indexOf(event.target);
		if (from < 0 || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		const { key } = event;
		const to = key === "ArrowUp" ? from - 1 : key === "ArrowDown" ? from + 1 : key === "Home" ? 0 : key === "End" ? messages.length - 1 : -1;
		if (!messages[to]) return;
		const one = messages[from].getBoundingClientRect();
		if (key === "ArrowUp" ? one.top < top() - 1 : key === "ArrowDown" && one.bottom > top() + box.clientHeight + 1) return;
		event.preventDefault();
		goTo(messages[to]);
	}, false);
	const sized = /* @__PURE__ */ new Set();
	const size = new ResizeObserver(() => look());
	read(true);
	watch.observe(list, {
		childList: true,
		characterData: true,
		subtree: true,
		attributeFilter: ["aria-busy"]
	});
	size.observe(list);
	size.observe(list.parentElement);
	size.observe(box);
	return {
		/** Goes to the newest. By a key, the focus goes too: the button is about to be gone. */
		jump: (byKey) => byKey ? goTo(messages.at(-1)) : toEnd(),
		/** A turn of the wheel over the button, which stands beside the box and not in it: the box goes on all the same. At its ends the page has it, as anywhere else. */
		wheel: (event) => {
			const by = event.deltaY * (event.deltaMode ? 16 : 1);
			if (!by || event.ctrlKey || (by < 0 ? box.scrollTop <= 0 : gap() < 1)) return;
			event.preventDefault();
			stopped();
			move();
			box.scrollBy({
				top: by,
				behavior: "instant"
			});
		},
		first: () => messages[0],
		look,
		destroy: () => {
			watch.disconnect();
			size.disconnect();
			stops.abort();
			clearTimeout(left);
			clearTimeout(rest);
			cancelAnimationFrame(frame);
		}
	};
}
var Shown = (0, import_react.createContext)({
	count: 0,
	words: ""
});
/** (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
	const { count, words } = (0, import_react.useContext)(Shown);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassReveal, {
		keep: true,
		shown: count > 0,
		word: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "tabular-nums",
			children: words
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 533,
			columnNumber: 47
		}, this),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "arrow-down" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 534,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 533,
		columnNumber: 5
	}, this);
}
/** The way to the newest. It stands still over what goes by: it reads that again once that has come to rest. */
function Jump({ shown, count, words, label, onJump, onTurn }) {
	const place = (0, import_react.useRef)(null);
	const [there, setThere] = (0, import_react.useState)(shown);
	if (shown && !there) setThere(true);
	(0, import_react.useEffect)(() => {
		if (shown || !there) return;
		const timer = setTimeout(() => setThere(false), 150);
		return () => clearTimeout(timer);
	}, [shown, there]);
	const last = (0, import_react.useRef)({
		count,
		words
	});
	if (shown) last.current = {
		count,
		words
	};
	const opens = last.current.count > 0;
	(0, import_react.useLayoutEffect)(() => {
		if (place.current) followGlass(place.current);
	}, [opens]);
	const turn = (0, import_react.useRef)(onTurn);
	turn.current = onTurn;
	(0, import_react.useEffect)(() => {
		const el = place.current;
		if (!el) return;
		const hear = (event) => turn.current(event);
		el.addEventListener("wheel", hear, { passive: false });
		return () => el.removeEventListener("wheel", hear);
	}, [there]);
	if (!there) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: place,
		"data-glass-skip": "",
		className: "pointer-events-none absolute inset-x-0 bottom-3 z-3 flex justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			inert: !shown,
			"data-gone": shown ? void 0 : "",
			className: "pointer-events-auto [transition:opacity_.2s_ease-out,scale_.6s_var(--spring)] motion-safe:starting:scale-[0.92] starting:opacity-0 data-gone:scale-[0.97] data-gone:opacity-0 data-gone:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!",
			style: { "--spring": SPRING },
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shown.Provider, {
				value: last.current,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					slack: { y: 8 },
					"aria-label": opens ? last.current.words : label,
					onMouseDown: (event) => event.preventDefault(),
					onClick: (event) => onJump(event.detail === 0),
					className: `min-w-10 transition-[padding] duration-[250ms] motion-reduce:transition-none ${opens ? "px-4!" : "px-3!"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 584,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 576,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 575,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 569,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 568,
		columnNumber: 5
	}, this);
}
function GlassMessageScroller({ children, onReachStart, newLabel = (count) => count === 1 ? "1 new message" : `${count} new messages`, jumpLabel = "Go to the newest", loadingLabel = "Loading older messages", edges = "fade", className = "", contentClassName = "", "aria-label": label, "aria-labelledby": labelledBy, ...rest }) {
	const list = (0, import_react.useRef)(null);
	const [control] = (0, import_react.useState)(createScrollAreaController);
	const keeper = (0, import_react.useRef)(void 0);
	const [count, setCount] = (0, import_react.useState)(0);
	const [away, setAway] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [said, setSaid] = (0, import_react.useState)([]);
	const ask = (0, import_react.useRef)((_) => {});
	const asked = (0, import_react.useRef)(null);
	ask.current = (at) => {
		if (at > 480) asked.current = null;
		const first = keeper.current?.first();
		if (at > NEAR || !onReachStart || loading || asked.current && asked.current.first === first) return;
		asked.current = { first };
		const work = onReachStart();
		if (!(work instanceof Promise)) return;
		setLoading(true);
		work.then(() => setLoading(false), () => {
			setLoading(false);
			asked.current = null;
		});
	};
	(0, import_react.useEffect)(() => {
		if (!loading && asked.current) keeper.current?.look();
	}, [loading]);
	(0, import_react.useLayoutEffect)(() => {
		if (!list.current) return;
		let id = 0;
		const made = createKeeper(list.current, control, {
			onNew: setCount,
			onAway: setAway,
			onSay: (text) => setSaid((was) => [...was.slice(-3), {
				id: id++,
				text
			}]),
			onTop: (at) => ask.current(at)
		});
		keeper.current = made;
		return made.destroy;
	}, [control]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `relative isolate flex min-h-0 flex-col ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
				stickToEnd: true,
				controller: control,
				edges,
				className: `min-h-0 grow rounded-[inherit] ${CLEAR_TOP} ${NO_ANCHOR}`,
				contentClassName: "flex min-h-full flex-col justify-end",
				children: [onReachStart && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid h-10 shrink-0 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "md",
						label: loading ? loadingLabel : "",
						className: `transition-opacity duration-150 ${loading ? "" : "opacity-0"}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 656,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 655,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: list,
					role: "log",
					"aria-live": "off",
					"aria-label": label,
					"aria-labelledby": labelledBy,
					className: /(^|\s)!?p[xy]?-/.test(contentClassName) ? contentClassName : `p-4 ${contentClassName}`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 659,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 653,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 664,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProseStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 665,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Jump, {
				shown: away,
				count,
				words: newLabel(count),
				label: jumpLabel,
				onJump: (byKey) => keeper.current?.jump(byKey),
				onTurn: (event) => keeper.current?.wheel(event)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 666,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-live": "polite",
				className: "sr-only",
				children: said.map(({ id, text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: text }, id, false, {
					fileName: _jsxFileName,
					lineNumber: 669,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 667,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 652,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassMessageScroller as t };
