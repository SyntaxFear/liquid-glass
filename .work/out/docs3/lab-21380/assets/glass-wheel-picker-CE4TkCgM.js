import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as isTypeaheadKey, t as createTypeahead } from "./typeahead-Beddo79X.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { B as SHAPED, E as OFF_AROUND, Ot as still, ht as noWider, jt as useAnswers, ot as hugs, y as INK } from "./glass-parts-DyUxHPok.js";
import { i as useReset, n as tellForm } from "./shared-DukVHxrL.js";
import { a as reelFade, c as wheelPx, i as mod, n as Reels, r as makeReel, t as DATE_REEL } from "./glass-reels-cq4QTN2k.js";
//#region src/components/liquid-glass/glass-wheel-picker.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-wheel-picker.tsx";
var entryOf = (option) => typeof option === "object" ? {
	value: option.value,
	label: option.label ?? String(option.value),
	disabled: !!option.disabled
} : {
	value: option,
	label: String(option),
	disabled: false
};
var alike = (a, b) => a.length === b.length && a.every((e, i) => Object.is(e.value, b[i].value) && e.label === b[i].label && e.disabled === b[i].disabled);
var HEIGHT = 2 * DATE_REEL.radius * DATE_REEL.row;
/** Entries on each side of the band that are in the page for a screen reader: past them a row has turned away. */
var NEAR = 4;
/** A list may have thousands of entries: a wheel is as wide as the widest of its longest. */
var MEASURED = 60;
/** Entries that Page Up and Down go by. */
var PAGE = 5;
var GroupContext = (0, import_react.createContext)(null);
function GlassWheelPicker({ children, options, value, defaultValue, onValueChange, loop, unit, name, form, required, intro = true, disabled = false, readOnly = false, className = "", ref, id, ...rest }) {
	const field = useFieldControl();
	const off = disabled || !!field?.disabled;
	const [reels] = (0, import_react.useState)(() => new Reels());
	const [turned] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
	const [settling] = (0, import_react.useState)(() => ({ count: 0 }));
	const root = (0, import_react.useRef)(null);
	const [waits, setWaits] = (0, import_react.useState)(intro);
	reels.commit = (wheel, index) => turned.get(wheel)?.(index);
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const read = () => reels.reduced = media.matches;
		read();
		media.addEventListener("change", read);
		return () => {
			media.removeEventListener("change", read);
			reels.stop();
		};
	}, [reels]);
	(0, import_react.useEffect)(() => {
		if (!waits || !root.current) return;
		const io = new IntersectionObserver((entries) => {
			if (!entries.some((e) => e.isIntersecting)) return;
			io.disconnect();
			let order = 0;
			for (const reel of reels.reels.values()) reel.el?.style.setProperty("--wheel-i", String(order++));
			if (!still()) reels.enter();
			setWaits(false);
		}, { threshold: .5 });
		io.observe(root.current);
		return () => io.disconnect();
	}, [waits, reels]);
	const group = (0, import_react.useMemo)(() => ({
		reels,
		turned,
		off,
		readOnly,
		settling
	}), [
		reels,
		turned,
		off,
		readOnly,
		settling
	]);
	const named = { id };
	const others = {};
	for (const [key, given] of Object.entries(rest)) (key.startsWith("aria-") ? named : others)[key] = given;
	const said = field ? field.props(named) : named;
	const one = children === void 0;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext.Provider, {
		value: group,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...others,
			...one ? {} : {
				role: "group",
				...said
			},
			ref: (el) => {
				root.current = el;
				if (typeof ref === "function") return ref(el);
				if (ref) ref.current = el;
			},
			"data-wheels": "",
			"data-wheel-waits": waits ? "" : void 0,
			className: `relative isolate inline-flex min-w-0 justify-center select-none ${hugs(className)} ${noWider(className)} ${OFF_AROUND} ${off ? "opacity-40" : ""} ${className}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: `pointer-events-none absolute inset-x-0 z-[1] rounded-xl bg-black/[0.05] dark:bg-white/[0.1] [[data-glass-tone=dark]_&]:bg-white/[0.1] [[data-glass-tone=light]_&]:bg-black/[0.05] ${SHAPED}`,
				style: {
					top: HEIGHT / 2 - DATE_REEL.row / 2,
					height: DATE_REEL.row
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 191,
				columnNumber: 9
			}, this), one ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassWheel, {
				...said,
				options: options ?? [],
				value,
				defaultValue,
				onValueChange,
				loop,
				unit,
				name: name ?? field?.name,
				form,
				required
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 198,
				columnNumber: 11
			}, this) : children]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 178,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 177,
		columnNumber: 5
	}, this);
}
/** One of several wheels under the band of a GlassWheelPicker. */
function GlassWheel({ options, value, defaultValue, onValueChange, loop = false, unit, name, form, required = false, disabled = false, readOnly = false, className = "", ref, onKeyDown, onBlur, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, ...rest }) {
	const group = (0, import_react.useContext)(GroupContext);
	if (!group) throw new Error("GlassWheel stands in a GlassWheelPicker.");
	const { reels, turned, settling } = group;
	const key = (0, import_react.useId)();
	const el = (0, import_react.useRef)(null);
	const drum = (0, import_react.useRef)(null);
	const lens = (0, import_react.useRef)(null);
	const sent = (0, import_react.useRef)(null);
	const [find] = (0, import_react.useState)(() => createTypeahead());
	const [shut, setShut] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const read = () => setShut(!!sent.current?.matches("fieldset:disabled *"));
		const watch = new MutationObserver(read);
		for (let set = el.current?.closest("fieldset"); set; set = set.parentElement?.closest("fieldset")) watch.observe(set, { attributeFilter: ["disabled"] });
		read();
		return () => watch.disconnect();
	}, []);
	const off = disabled || group.off || shut;
	const fixed = off || readOnly || group.readOnly;
	const given = options.map(entryOf);
	const [kept, setKept] = (0, import_react.useState)(given);
	const same = kept === given || alike(kept, given);
	if (!same) setKept(given);
	const list = same ? kept : given;
	const count = list.length;
	const spec = (0, import_react.useMemo)(() => ({
		type: key,
		min: 0,
		count,
		step: 1,
		cyclic: loop && count > 1,
		label: (i) => list[i]?.label ?? "",
		off: list.some((e) => e.disabled) ? (i) => !!list[i]?.disabled : void 0
	}), [
		key,
		list,
		count,
		loop
	]);
	const longest = (0, import_react.useMemo)(() => list.map((e) => e.label).sort((a, b) => b.length - a.length).slice(0, MEASURED), [list]);
	const first = list.find((e) => !e.disabled)?.value ?? null;
	const [own, setOwn] = (0, import_react.useState)(value !== void 0 ? value : defaultValue);
	const held = own === void 0 ? first : own;
	const latest = (0, import_react.useRef)({
		held,
		value
	});
	latest.current = {
		held,
		value
	};
	const answers = useAnswers(value, () => latest.current.held, () => latest.current.value !== void 0 && setOwn(latest.current.value));
	const [place, setPlace] = (0, import_react.useState)(-1);
	const index = held === null ? -1 : place >= 0 && Object.is(list[place]?.value, held) ? place : list.findIndex((e) => Object.is(e.value, held));
	/** Where the wheel stands, also with nothing chosen. */
	const stood = (0, import_react.useRef)(-1);
	const stands = index >= 0 ? index : count === 0 ? -1 : Math.min(count - 1, stood.current >= 0 ? stood.current : Math.max(0, list.findIndex((e) => !e.disabled)));
	const tells = (0, import_react.useRef)(false);
	const choose = (i) => {
		const entry = list[i];
		if (!entry || entry.disabled || fixed) return;
		setPlace(i);
		if (Object.is(entry.value, held)) return;
		latest.current.held = entry.value;
		tells.current = true;
		answers(entry.value);
		setOwn(entry.value);
		onValueChange?.(entry.value);
	};
	const chooses = (0, import_react.useRef)(choose);
	chooses.current = choose;
	const fill = () => {
		if (sent.current) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(sent.current, index < 0 ? "" : String(held));
	};
	(0, import_react.useLayoutEffect)(() => {
		fill();
		if (tells.current) tellForm(sent.current, "input", "change");
		tells.current = false;
	}, [held, index]);
	const had = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (value === void 0 && had.current && index < 0 && held !== null && count > 0) {
			const near = reels.reels.get(key);
			if (near) chooses.current(mod(reels.land(near, stands), count));
		}
		had.current = index >= 0 || had.current && count === 0;
	});
	/** The next place the wheel goes to is taken at once: nobody has turned it. */
	const jumps = (0, import_react.useRef)(true);
	const began = (0, import_react.useRef)(defaultValue);
	useReset(el, () => {
		if (value === void 0) {
			jumps.current = true;
			setPlace(-1);
			setOwn(began.current);
			stood.current = -1;
		}
		fill();
	});
	(0, import_react.useLayoutEffect)(() => {
		let reel = reels.reels.get(key);
		if (!reel) {
			reel = makeReel(spec, Math.max(0, stands), index < 0 ? null : index);
			reels.reels.set(key, reel);
		} else if (reel.spec !== spec) {
			reel.spec = spec;
			if (reel.motion !== "drag" && !(reel.commit && reel.target < count)) jumps.current = true;
		}
		reel.el = el.current;
		reel.drum = Array.from(drum.current?.children ?? []);
		reel.lens = Array.from(lens.current?.children ?? []);
		reel.shown = [];
		reels.draw(reel);
	}, [
		reels,
		key,
		spec
	]);
	(0, import_react.useLayoutEffect)(() => {
		const go = (i) => chooses.current(i);
		turned.set(key, go);
		return () => {
			turned.delete(key);
			reels.reels.delete(key);
		};
	}, [
		reels,
		turned,
		key
	]);
	(0, import_react.useLayoutEffect)(() => {
		const reel = reels.reels.get(key);
		if (!reel) return;
		stood.current = stands;
		const now = index < 0 ? null : index;
		const news = reel.value !== now;
		reel.value = now;
		if (jumps.current) {
			jumps.current = false;
			reel.motion = "rest";
			reel.commit = false;
			reel.drag = null;
			reel.spring.v = 0;
			reel.pos = reel.target = reel.spring.x = Math.max(0, stands);
			reels.draw(reel);
			return;
		}
		if (stands < 0) return;
		const current = spec.cyclic ? mod(reel.target, count) : reel.target;
		if (stands === current) return;
		if (reel.motion === "drag" || reel.motion === "wheel" || reel.commit && !news) return;
		let to = stands;
		if (spec.cyclic) {
			let way = mod(stands - current, count);
			if (way > count / 2) way -= count;
			to = reel.target + way;
		}
		reels.settle(reel, to, {
			wait: settling.count++ * DATE_REEL.stagger,
			pace: performance.now() - reels.keyAt < 250 ? DATE_REEL.spring : DATE_REEL.set
		});
		queueMicrotask(() => settling.count = 0);
	});
	/** Lets go of it where it is: turned off in the middle of a drag, or Escape. */
	const drop = () => {
		const reel = reels.reels.get(key);
		if (!reel?.drag) return;
		reel.drag = null;
		reel.spring.v = 0;
		el.current?.removeAttribute("data-dragging");
		reels.settle(reel, spec.cyclic ? Math.round((reel.pos - stands) / count) * count + stands : Math.max(0, stands));
	};
	(0, import_react.useLayoutEffect)(() => {
		if (fixed) drop();
	}, [fixed]);
	(0, import_react.useEffect)(() => {
		const node = el.current;
		if (!node || fixed || !count) return;
		const onWheel = (e) => {
			const reel = reels.reels.get(key);
			if (!reel || reel.drag || e.ctrlKey || !e.deltaY) return;
			e.preventDefault();
			reels.roll(reel, wheelPx(e, node.clientHeight));
		};
		node.addEventListener("wheel", onWheel, { passive: false });
		return () => node.removeEventListener("wheel", onWheel);
	}, [
		reels,
		key,
		fixed,
		count
	]);
	const down = (e) => {
		onPointerDown?.(e);
		const reel = reels.reels.get(key);
		if (e.defaultPrevented || !reel || off || e.button !== 0 || reel.drag) return;
		e.preventDefault();
		e.currentTarget.dataset.pressed = "";
		e.currentTarget.focus({ preventScroll: true });
		if (fixed || !count) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		reels.grab(reel, e.clientY, e.pointerId);
		e.currentTarget.setAttribute("data-dragging", "");
	};
	const move = (e) => {
		onPointerMove?.(e);
		const reel = reels.reels.get(key);
		if (reel?.drag?.pointer === e.pointerId) reels.pull(reel, e.clientY);
	};
	const up = (e) => {
		const reel = reels.reels.get(key);
		if (reel?.drag?.pointer !== e.pointerId) return;
		e.currentTarget.removeAttribute("data-dragging");
		const box = e.currentTarget.getBoundingClientRect();
		reels.letGo(reel, e.type === "pointerup" ? e.clientY - (box.top + box.height / 2) : void 0);
	};
	/** The nearest entry that can be chosen from `at` on, `way` first, or none. */
	const seek = (at, way, back = true) => {
		for (let far = 0; far < count; far++) {
			const to = at + far * way;
			if (!spec.cyclic && (to < 0 || to >= count)) break;
			if (!list[mod(to, count)].disabled) return to;
		}
		return back ? seek(at - way, way === 1 ? -1 : 1, false) : null;
	};
	const go = (to) => {
		const reel = reels.reels.get(key);
		if (!reel || to === null) return;
		reels.keyAt = performance.now();
		const i = mod(to, count);
		if (to !== reel.target) reels.settle(reel, to);
		reel.commit = false;
		reel.value = i;
		choose(i);
	};
	const keyDown = (e) => {
		onKeyDown?.(e);
		if (e.key !== "Shift") delete e.currentTarget.dataset.pressed;
		if (e.defaultPrevented || e.target !== e.currentTarget || e.ctrlKey || e.metaKey || e.altKey || off) return;
		const reel = reels.reels.get(key);
		if (!reel) return;
		if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
			const wheels = [...e.currentTarget.closest("[data-wheels]")?.querySelectorAll("[data-wheel][tabindex=\"0\"]") ?? []];
			const way = e.key === "ArrowRight" === (getComputedStyle(e.currentTarget).direction !== "rtl") ? 1 : -1;
			const next = wheels[wheels.indexOf(e.currentTarget) + way];
			if (wheels.length > 1) e.preventDefault();
			return next?.focus({ preventScroll: true });
		}
		if (reel.drag && e.key === "Escape") {
			e.preventDefault();
			e.stopPropagation();
			return drop();
		}
		if (fixed || !count || reel.drag) return;
		const at = reel.motion === "wheel" ? reels.land(reel, reel.wheelTarget) : reel.target;
		const last = count - 1;
		const by = {
			ArrowDown: 1,
			ArrowUp: -1,
			PageDown: PAGE,
			PageUp: -5
		}[e.key];
		if (by) {
			const to = spec.cyclic ? at + by : Math.max(0, Math.min(last, at + by));
			e.preventDefault();
			return go(Math.abs(by) === 1 ? to === at ? at : seek(to, by, false) ?? at : seek(to, by > 0 ? 1 : -1));
		}
		if (e.key === "Home" || e.key === "End") {
			e.preventDefault();
			return go(spec.cyclic ? at - mod(at, count) + (seek(e.key === "Home" ? 0 : last, e.key === "Home" ? 1 : -1) ?? 0) : seek(e.key === "Home" ? 0 : last, e.key === "Home" ? 1 : -1));
		}
		if (isTypeaheadKey(e.nativeEvent)) {
			const to = find(e.key, list.map((entry) => entry.disabled ? "" : entry.label), mod(at, count));
			if (to === void 0 || to < 0) return;
			e.preventDefault();
			let way = to - mod(at, count);
			if (spec.cyclic && Math.abs(way) > count / 2) way -= Math.sign(way) * count;
			return go(at + way);
		}
		if (e.key === " " || e.key === "Enter") {
			if (e.key === " ") e.preventDefault();
			if (index < 0) {
				e.preventDefault();
				go(reels.land(reel, at));
			}
		}
	};
	const [before, after] = spec.cyclic ? [Math.min(NEAR, Math.ceil(count / 2) - 1), Math.min(NEAR, Math.floor(count / 2))] : [Math.min(NEAR, stands), Math.min(NEAR, count - 1 - stands)];
	const near = stands < 0 ? [] : Array.from({ length: before + after + 1 }, (_, k) => ({
		i: mod(stands - before + k, count),
		off: k - before
	}));
	const row = "absolute inset-x-0 top-1/2 truncate text-center will-change-transform";
	const rowStyle = {
		height: DATE_REEL.row,
		marginTop: -DATE_REEL.row / 2,
		lineHeight: `${DATE_REEL.row}px`,
		opacity: 0
	};
	const fade = { transition: reelFade("var(--wheel-i,0)") };
	const nodes = (style) => Array.from({ length: 11 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		dir: "auto",
		className: row,
		style
	}, i, false, {
		fileName: _jsxFileName,
		lineNumber: 543,
		columnNumber: 83
	}, this));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...rest,
		ref: (node) => {
			el.current = node;
			if (typeof ref === "function") return ref(node);
			if (ref) ref.current = node;
		},
		role: "listbox",
		tabIndex: off ? -1 : 0,
		"aria-activedescendant": stands < 0 ? void 0 : `${key}${stands}`,
		"aria-disabled": off || void 0,
		"aria-readonly": !off && fixed || void 0,
		"aria-required": required || void 0,
		"data-wheel": "",
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		onKeyDown: keyDown,
		onBlur: (e) => {
			onBlur?.(e);
			delete e.currentTarget.dataset.pressed;
			const reel = reels.reels.get(key);
			if (!reel?.commit) return;
			if (reel.motion === "wheel") reel.target = reels.land(reel, reel.wheelTarget);
			reels.tell(reel);
		},
		onPointerDown: down,
		onPointerMove: move,
		onPointerUp: (e) => {
			onPointerUp?.(e);
			up(e);
		},
		onPointerCancel: (e) => {
			onPointerCancel?.(e);
			up(e);
		},
		className: `relative flex min-w-11 grow justify-center rounded-xl px-1 text-lg before:w-1 before:shrink-[9999999] after:w-1 after:shrink-[9999999] ${unit || longest.some((label) => label.length > 4) ? "" : "shrink-0"} tabular-nums outline-none focus-visible:not-data-pressed:outline-2 focus-visible:not-data-pressed:outline-solid focus-visible:not-data-pressed:outline-[#3291FF] ${fixed ? "cursor-default" : "cursor-grab touch-none data-dragging:cursor-grabbing"} ${disabled && !group.off ? "opacity-40" : ""} ${className}`,
		style: {
			height: HEIGHT,
			...rest.style
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "relative block h-full min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "invisible grid grid-cols-[minmax(0,auto)] font-medium",
						style: {
							height: DATE_REEL.row,
							lineHeight: `${DATE_REEL.row}px`,
							marginTop: HEIGHT / 2 - DATE_REEL.row / 2
						},
						children: longest.map((label, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "col-start-1 row-start-1 truncate px-px",
							children: label
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 589,
							columnNumber: 13
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 587,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						ref: drum,
						className: "pointer-events-none absolute inset-0 z-0 text-neutral-500 in-data-[glass-tone]:text-current/70! in-data-[wheel-waits]:opacity-0 dark:text-neutral-400",
						style: fade,
						children: nodes(rowStyle)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 595,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						ref: lens,
						"data-wheel-window": "",
						className: `pointer-events-none absolute inset-x-0 z-[2] overflow-hidden font-medium in-data-[wheel-waits]:opacity-0 ${INK} ${index < 0 ? "opacity-0 in-aria-invalid:opacity-100" : ""} in-aria-invalid:text-[#FF3B30]! dark:in-aria-invalid:text-[#FF453A]! [[data-glass-tone=dark]_[aria-invalid=true]_&]:text-[#FF453A]! [[data-glass-tone=light]_[aria-invalid=true]_&]:text-[#FF3B30]!`,
						style: {
							top: HEIGHT / 2 - DATE_REEL.row / 2,
							height: DATE_REEL.row,
							...fade
						},
						children: nodes({
							...rowStyle,
							top: DATE_REEL.row / 2
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 599,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 585,
				columnNumber: 7
			}, this),
			unit && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-wheel-unit": "",
				className: `pointer-events-none relative z-[2] flex h-9 min-w-0 shrink-[9999] flex-wrap self-center overflow-hidden text-[15px] leading-9 font-medium transition-opacity duration-150 in-data-[wheel-waits]:opacity-0 text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("i", { className: "h-9 w-px" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 612,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ps-[5px] whitespace-nowrap",
					children: unit
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 613,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 610,
				columnNumber: 9
			}, this),
			near.map(({ i, off: far }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id: `${key}${i}`,
				role: "option",
				"aria-selected": i === index,
				"aria-disabled": list[i].disabled || void 0,
				"aria-setsize": count,
				"aria-posinset": i + 1,
				onClick: () => go(reels.reels.get(key).target + far),
				className: "pointer-events-none absolute inset-x-0 truncate opacity-0",
				style: {
					top: HEIGHT / 2 + DATE_REEL.radius * DATE_REEL.row * Math.sin(far * DATE_REEL.angle) - DATE_REEL.row / 2,
					height: DATE_REEL.row
				},
				children: unit ? `${list[i].label} ${unit}` : list[i].label
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 618,
				columnNumber: 9
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
				ref: sent,
				type: "text",
				name: index < 0 ? void 0 : name,
				form,
				required,
				disabled: off,
				defaultValue: index < 0 ? "" : String(held),
				"aria-hidden": true,
				tabIndex: -1,
				onFocus: () => el.current?.focus({ preventScroll: true }),
				className: "pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 634,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 545,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassWheelPicker as n, GlassWheel as t };
