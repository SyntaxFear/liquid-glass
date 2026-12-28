import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as Field } from "./field-uSuf9HCA.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { C as LINE, G as TONE, jt as useAnswers, mt as noContent } from "./glass-parts-DyUxHPok.js";
import { i as useReset, n as tellForm } from "./shared-DukVHxrL.js";
import { a as GlassInputGroupText, i as GlassInputGroupSeparator, r as GlassInputGroupInput, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
//#region src/components/liquid-glass/glass-card-number.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var FOURS = [
	4,
	4,
	4,
	4,
	3
];
var TO_19 = [
	16,
	17,
	18,
	19
];
/** The first that fits: UnionPay's 62 before Discover's 6, Maestro's few beginnings last. */
var CARD_BRANDS = {
	visa: {
		name: "Visa",
		begins: /^4/,
		lengths: [
			13,
			16,
			19
		],
		usual: 16,
		groups: FOURS,
		cvc: 3
	},
	mastercard: {
		name: "Mastercard",
		begins: /^(5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/,
		lengths: [16],
		usual: 16,
		groups: FOURS,
		cvc: 3
	},
	amex: {
		name: "Amex",
		begins: /^3[47]/,
		lengths: [15],
		usual: 15,
		groups: [
			4,
			6,
			5
		],
		cvc: 4
	},
	diners: {
		name: "Diners",
		begins: /^3(0[0-5]|095|[689])/,
		lengths: [14],
		usual: 14,
		groups: [
			4,
			6,
			4
		],
		cvc: 3
	},
	jcb: {
		name: "JCB",
		begins: /^35(2[89]|[3-8])/,
		lengths: TO_19,
		usual: 16,
		groups: FOURS,
		cvc: 3
	},
	unionpay: {
		name: "UnionPay",
		begins: /^62/,
		lengths: TO_19,
		usual: 16,
		groups: FOURS,
		cvc: 3,
		unchecked: true
	},
	discover: {
		name: "Discover",
		begins: /^6(011|4[4-9]|5)/,
		lengths: TO_19,
		usual: 16,
		groups: FOURS,
		cvc: 3
	},
	maestro: {
		name: "Maestro",
		begins: /^(50|5[6-8]|6[37])/,
		lengths: [
			12,
			13,
			14,
			15,
			16,
			17,
			18,
			19
		],
		usual: 16,
		groups: FOURS,
		cvc: 3
	}
};
var BRANDS = Object.keys(CARD_BRANDS);
var LONGEST = 19;
/** The digits in a text, as 0 to 9: Arabic, Persian and full-width ones too. */
var cardDigits = (text) => text.replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g, (digit) => String(digit.charCodeAt(0) & 15)).replace(/\D/g, "");
/** Whose card it is, or `null` while its first digits do not say. */
var cardBrand = (digits) => BRANDS.find((brand) => CARD_BRANDS[brand].begins.test(digits)) ?? null;
var longest = (digits) => {
	const brand = cardBrand(digits);
	return brand ? Math.max(...CARD_BRANDS[brand].lengths) : LONGEST;
};
/** Whether the last digit fits the others (Luhn): it catches a digit that is wrong and two that are the wrong way round. */
var fits = (digits) => {
	let sum = 0;
	for (let i = 0; i < digits.length; i++) {
		const digit = Number(digits[digits.length - 1 - i]) * (i % 2 ? 2 : 1);
		sum += digit > 9 ? digit - 9 : digit;
	}
	return sum % 10 === 0;
};
/** Whether the number is written right: as long as those of its brand, with a last digit that fits. */
function isCardNumber(digits) {
	const brand = cardBrand(digits);
	const { lengths, unchecked } = brand ? CARD_BRANDS[brand] : {
		lengths: CARD_BRANDS.maestro.lengths,
		unchecked: false
	};
	return lengths.includes(digits.length) && !/^0+$/.test(digits) && (!!unchecked || fits(digits));
}
/** Whether it has as many digits as nearly all of its brand: nobody has to write on. */
var isUsualLength = (digits) => digits.length === CARD_BRANDS[cardBrand(digits) ?? "visa"].usual;
/** The number's digits, no more than there can be. `pasted`: with something after it (`4242 4242 4242 4242 12/28`), the number is its first digits that fit. */
function readCardNumber(text, pasted = false) {
	const all = cardDigits(text);
	const usual = CARD_BRANDS[cardBrand(all) ?? "visa"].usual;
	return pasted && all.length > usual && !isCardNumber(all) && isCardNumber(all.slice(0, usual)) ? all.slice(0, usual) : all.slice(0, longest(all));
}
/** As it stands on the card: `4242 4242 4242 4242`, `3782 822463 10005`. */
function writeCardNumber(digits) {
	const brand = cardBrand(digits);
	const parts = [];
	let at = 0;
	for (const size of brand ? CARD_BRANDS[brand].groups : FOURS) {
		if (at < digits.length) parts.push(digits.slice(at, at + size));
		at += size;
	}
	return parts.join(" ");
}
/**
* Month and year as `MM/YY`, as far as they are written, out of anything a person or a browser writes: `12/28`,
* `12 / 2028`, `2028-12`, `1228`, `5` (which can only be May). A year of four digits is three for a moment, `12/202`.
*/
function readCardExpiry(text) {
	const [, year, after] = /^\D*(\d{4})\D+(\d{1,2})\D*$/.exec(text.replace(/\p{Nd}/gu, cardDigits)) ?? [];
	if (year) return `${after.padStart(2, "0")}/${year.slice(2)}`;
	const [, one, rest] = /^\D*(\d)\D+(.*)$/.exec(text.replace(/\p{Nd}/gu, cardDigits)) ?? [];
	let digits = one && one !== "0" ? `0${one}${cardDigits(rest)}` : cardDigits(text);
	if (/^[2-9]/.test(digits) || /^1[3-9]/.test(digits)) digits = `0${digits}`;
	const month = digits.slice(0, 2);
	const written = digits.slice(2);
	const short = /^20\d\d/.test(written) ? written.slice(2, 4) : /^20\d/.test(written) ? written.slice(0, 3) : written.slice(0, 2);
	return digits.length < 2 ? digits : `${month}/${short}`;
}
/** `12 / 28`; the stroke stands as soon as there is a month. */
var writeCardExpiry = (expiry) => expiry.replace("/", " / ");
/** What is wrong with a date on a card, today. A card is good until the last day of its month. */
function cardExpiryProblem(expiry, today) {
	const [, month, year] = /^(0[1-9]|1[0-2])\/(\d\d)$/.exec(expiry) ?? [];
	if (!month) return "expiry";
	const months = (2e3 + Number(year) - today.getFullYear()) * 12 + Number(month) - 1 - today.getMonth();
	return months < 0 ? "past" : months > 240 ? "expiry" : null;
}
/** How many digits its security code has: 4 on an American Express, else 3; either while nobody knows. */
var isCardCode = (cvc, brand) => brand ? cvc.length === CARD_BRANDS[brand].cvc : cvc.length === 3 || cvc.length === 4;
//#endregion
//#region src/components/liquid-glass/glass-card-input.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-card-input.tsx";
var LABELS = {
	/** The parts, for a screen reader. */
	number: "Card number",
	expiry: "Expiry date",
	cvc: "Security code",
	/** What stands in them while they are empty. */
	numberHint: "1234 1234 1234 1234",
	expiryHint: "MM / YY",
	cvcHint: "CVC",
	/** What is wrong, in a GlassFieldError without words of its own, or by the browser. */
	wrongNumber: "Check the card number.",
	wrongBrand: "This kind of card is not accepted.",
	wrongExpiry: "Enter the month and the year on the card.",
	past: "This card has expired.",
	wrongCvc: "Enter the security code of the card."
};
var PARTS = [
	"number",
	"expiry",
	"cvc"
];
var EMPTY = {
	number: "",
	expiry: "",
	cvc: ""
};
/** From here on it is one line: a number of 19 digits, a brand, a date and a code side by side. (Each a literal, for Tailwind.) */
var WIDE = {
	sm: {
		box: "w-md",
		own: "[--glass-own:28rem]",
		line: "@[25rem]:flex-nowrap",
		first: "@[25rem]:basis-0",
		second: "@[25rem]:order-none @[25rem]:basis-auto @[25rem]:grow-0",
		rule: "@[25rem]:hidden",
		side: "@[25rem]:block",
		brand: "@[25rem]:order-none",
		expiry: "w-[4.25rem] flex-none",
		cvc: "@[25rem]:w-11 @[25rem]:flex-none",
		high: "h-[30px]"
	},
	md: {
		box: "w-md",
		own: "[--glass-own:28rem]",
		line: "@[25rem]:flex-nowrap",
		first: "@[25rem]:basis-0",
		second: "@[25rem]:order-none @[25rem]:basis-auto @[25rem]:grow-0",
		rule: "@[25rem]:hidden",
		side: "@[25rem]:block",
		brand: "@[25rem]:order-none",
		expiry: "w-[4.25rem] flex-none",
		cvc: "@[25rem]:w-11 @[25rem]:flex-none",
		high: "h-[38px]"
	},
	lg: {
		box: "w-lg",
		own: "[--glass-own:32rem]",
		line: "@[28rem]:flex-nowrap",
		first: "@[28rem]:basis-0",
		second: "@[28rem]:order-none @[28rem]:basis-auto @[28rem]:grow-0",
		rule: "@[28rem]:hidden",
		side: "@[28rem]:block",
		brand: "@[28rem]:order-none",
		expiry: "w-20 flex-none",
		cvc: "@[28rem]:w-12 @[28rem]:flex-none",
		high: "h-[46px]"
	}
};
/** As it is held: only what can be on a card. */
var tidy = (card) => {
	return {
		number: readCardNumber(String(card?.number ?? "")),
		expiry: readCardExpiry(String(card?.expiry ?? "")),
		cvc: cardDigits(String(card?.cvc ?? "")).slice(0, 4)
	};
};
var keyOf = (card) => PARTS.map((part) => card[part]).join(" ");
var written = (card, part) => part === "number" ? writeCardNumber(card.number) : part === "expiry" ? writeCardExpiry(card.expiry) : card.cvc;
function GlassCardInput({ value: given, defaultValue, onValueChange, brands, marks, labels: words, size = "md", name, form, required = false, disabled = false, readOnly = false, autoFocus, shake, surface, material, className = "", ref, onInput, onPaste, onBlur, onKeyDown, ...rest }) {
	const labels = {
		...LABELS,
		...words
	};
	const [first] = (0, import_react.useState)(() => tidy(given === void 0 ? defaultValue : given));
	const [card, setCard] = (0, import_react.useState)(first);
	const mine = given === void 0 ? void 0 : tidy(given);
	const latest = (0, import_react.useRef)({
		card,
		mine
	});
	latest.current = {
		card,
		mine
	};
	const tell = useAnswers(mine && keyOf(mine), () => keyOf(latest.current.card), () => latest.current.mine && setCard(latest.current.mine));
	const brand = cardBrand(card.number);
	const inputs = (0, import_react.useRef)({});
	(0, import_react.useImperativeHandle)(ref, () => inputs.current.number, []);
	(0, import_react.useLayoutEffect)(() => {
		for (const part of PARTS) {
			const el = inputs.current[part];
			const text = written(card, part);
			if (el && el.value !== text) el.value = text;
		}
	});
	const wrongIn = (now) => {
		if (keyOf(now) === keyOf(EMPTY)) return {};
		const whose = cardBrand(now.number);
		const date = cardExpiryProblem(now.expiry, /* @__PURE__ */ new Date());
		return {
			...brands && whose && !brands.includes(whose) ? { number: labels.wrongBrand } : !isCardNumber(now.number) || brands && !whose ? { number: labels.wrongNumber } : {},
			...date ? { expiry: date === "past" ? labels.past : labels.wrongExpiry } : {},
			...isCardCode(now.cvc, whose) ? {} : { cvc: labels.wrongCvc }
		};
	};
	const detailsOf = (now) => ({
		brand: cardBrand(now.number),
		complete: !!now.number && !Object.keys(wrongIn(now)).length
	});
	const why = (0, import_react.useRef)("");
	(0, import_react.useLayoutEffect)(() => {
		const el = inputs.current.number;
		const wrong = wrongIn(card);
		const text = wrong.number ?? wrong.expiry ?? wrong.cvc ?? "";
		if (!el || why.current === text) return;
		const was = !!why.current;
		why.current = text;
		el.setCustomValidity(text);
		if (was !== !!text) tellForm(el, "change");
	});
	/** The parts that are shown as wrong: one that was left so, or that the form was held back for, until it is right. */
	const [red, setRed] = (0, import_react.useState)([]);
	const blame = (which, now = latest.current.card) => {
		const wrong = wrongIn(now);
		setRed((had) => {
			const next = PARTS.filter((part) => wrong[part] && (had.includes(part) || which.includes(part)));
			return next.join() === had.join() ? had : next;
		});
	};
	const go = (part, end) => {
		const el = part && inputs.current[part];
		if (!el) return;
		el.focus({ preventScroll: true });
		const at = end ? el.value.length : 0;
		el.setSelectionRange(at, at);
	};
	const next = (part) => PARTS[PARTS.indexOf(part) + 1];
	const previous = (part) => PARTS[PARTS.indexOf(part) - 1];
	const write = (part, event) => {
		const { isComposing, inputType = "" } = event.nativeEvent;
		if (isComposing) return;
		const el = event.currentTarget;
		const caret = el.selectionStart ?? el.value.length;
		let before = el.value.slice(0, caret);
		let after = el.value.slice(caret);
		const had = latest.current.card;
		if (inputType.startsWith("delete") && cardDigits(el.value) === cardDigits(had[part])) {
			if (inputType.endsWith("Forward")) after = after.replace(/\p{Nd}/u, "");
			else before = before.replace(/\p{Nd}(?=\P{Nd}*$)/u, "");
		}
		if (part === "expiry" && cardDigits(before).length < 2 && /^(delete|insertText)/.test(inputType) && !inputType.endsWith("Forward")) {
			after = "";
			if (inputType.startsWith("delete")) before = cardDigits(before);
		}
		const text = before + after;
		const now = {
			...had,
			[part]: part === "number" ? readCardNumber(text, !inputType.startsWith("insertText")) : part === "expiry" ? readCardExpiry(text) : cardDigits(text).slice(0, cardBrand(had.number) ? CARD_BRANDS[cardBrand(had.number)].cvc : 4)
		};
		const shown = written(now, part);
		el.value = shown;
		let at = shown.length;
		for (let left = cardDigits(after).length; at > 0 && left > 0; at--) if (/\d/.test(shown[at - 1])) left--;
		const here = el.ownerDocument.activeElement === el;
		if (here) el.setSelectionRange(at, at);
		if (keyOf(now) !== keyOf(had)) {
			latest.current.card = now;
			setCard(now);
			tell(keyOf(now));
			onValueChange?.(now, detailsOf(now));
		}
		const wrong = wrongIn(now);
		const whole = part === "number" ? isUsualLength(now.number) : part === "expiry" ? /^\d\d\/(?!20$)\d\d$/.test(now.expiry) : false;
		blame(whole ? [part] : [], now);
		if (here && whole && !wrong[part] && at === shown.length && /^insert(Text|FromPaste|CompositionText)/.test(inputType) && keyOf(now) !== keyOf(had)) go(next(part), true);
	};
	const paste = (part, event) => {
		const text = event.clipboardData.getData("text");
		if (event.defaultPrevented || readOnly || (part === "number" ? cardDigits(text).length < 12 : part === "expiry" ? cardDigits(text).length < 3 : true)) return;
		event.preventDefault();
		const el = event.currentTarget;
		el.value = text;
		el.setSelectionRange(text.length, text.length);
		el.dispatchEvent(new InputEvent("input", {
			bubbles: true,
			inputType: "insertFromPaste"
		}));
	};
	const keys = (part, event) => {
		const el = event.currentTarget;
		if (event.defaultPrevented || event.nativeEvent.isComposing || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey || el.selectionStart !== el.selectionEnd) return;
		const { key } = event;
		const start = el.selectionStart === 0;
		const to = key === "Backspace" && !el.value || key === "ArrowLeft" && start ? previous(part) : key === "ArrowRight" && el.selectionStart === el.value.length ? next(part) : void 0;
		if (!to) return;
		event.preventDefault();
		go(to, key !== "ArrowRight");
	};
	const root = (0, import_react.useRef)(null);
	useReset(root, () => {
		setRed([]);
		setCard({ ...latest.current.mine ?? first });
	});
	const field = useFieldControl();
	const id = (0, import_react.useId)();
	const wrong = red.length ? wrongIn(card) : {};
	const off = disabled || !!field?.disabled;
	const wide = WIDE[size];
	const own = /(^|\s)!?(w-|size-|max-w-)/.test(className) ? "" : wide.box;
	const input = (part, look) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupInput, {
		...part === "number" ? {
			...rest,
			autoFocus,
			required
		} : {},
		ref: (el) => void (inputs.current[part] = el),
		type: "text",
		inputMode: "numeric",
		autoComplete: part === "number" ? "cc-number" : part === "expiry" ? "cc-exp" : "cc-csc",
		autoCorrect: "off",
		spellCheck: false,
		enterKeyHint: part === "cvc" ? "done" : "next",
		"aria-label": part === "number" && rest["aria-label"] || labels[part],
		"aria-invalid": red.includes(part) || void 0,
		"aria-describedby": [part === "number" && rest["aria-describedby"], red.includes(part) && !(part === "number" && field) && `${id}${part}`].filter(Boolean).join(" ") || void 0,
		placeholder: labels[`${part}Hint`],
		name: "",
		form,
		defaultValue: written(first, part),
		disabled: off,
		readOnly,
		onCompositionEnd: (event) => write(part, event),
		onInput: (event) => {
			if (part === "number") onInput?.(event);
			write(part, event);
		},
		onPaste: (event) => {
			if (part === "number") onPaste?.(event);
			paste(part, event);
		},
		onKeyDown: (event) => {
			if (part === "number") onKeyDown?.(event);
			keys(part, event);
		},
		onBlur: (event) => {
			if (part === "number") onBlur?.(event);
			if (latest.current.card[part]) blame([part]);
		},
		onInvalid: part !== "number" ? void 0 : () => {
			blame(PARTS);
			const wrong = wrongIn(latest.current.card);
			const at = PARTS.find((one) => wrong[one]);
			if (at && at !== "number") setTimeout(() => inputs.current.number?.ownerDocument.activeElement === inputs.current.number && go(at, true));
		},
		className: `tabular-nums ${red.includes(part) ? TONE.red.text : ""} ${look}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 287,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
		size,
		disabled,
		shake,
		surface,
		material,
		className: `${own} ${noContent(className, wide.own)} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: root,
			"data-input-group-lines": "",
			dir: "ltr",
			className: "@container w-full min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `flex flex-wrap items-center gap-x-2 ${wide.line}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `flex min-w-0 grow basis-full items-center gap-x-2 ${wide.high} ${wide.first}`,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupText, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CardGlyph, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 343,
								columnNumber: 15
							}, this) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 342,
								columnNumber: 13
							}, this), input("number", "")]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 341,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupText, {
							"aria-live": "polite",
							className: `order-2 text-[13px] ${wide.brand}`,
							children: brand && (marks?.[brand] ?? CARD_BRANDS[brand].name)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 348,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: `h-px w-full ${LINE} ${wide.rule}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 351,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
							disabled: off,
							render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 353,
								columnNumber: 41
							}, this),
							className: `order-1 flex min-w-0 grow basis-0 items-center gap-x-2 ${wide.high} ${wide.second}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: `hidden ${wide.side}`,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupSeparator, { className: "block" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 355,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 354,
									columnNumber: 13
								}, this),
								input("expiry", wide.expiry),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupSeparator, {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 358,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
									disabled: off,
									render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "contents" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 359,
										columnNumber: 43
									}, this),
									children: input("cvc", wide.cvc)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 359,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 353,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 340,
					columnNumber: 9
				}, this),
				red.map((part) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					id: `${id}${part}`,
					hidden: true,
					children: wrong[part]
				}, part, false, {
					fileName: _jsxFileName,
					lineNumber: 366,
					columnNumber: 11
				}, this)),
				!!name && PARTS.map((part) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
					type: "hidden",
					name: `${name}-${part}`,
					form,
					value: card[part],
					disabled: off
				}, part, false, {
					fileName: _jsxFileName,
					lineNumber: 370,
					columnNumber: 40
				}, this))
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 339,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 337,
		columnNumber: 5
	}, this);
}
/** A card, drawn as the kit's marks are. */
var CardGlyph = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.8",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M5 5.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2M3 10h18M6.5 14.5h4" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 379,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 378,
	columnNumber: 3
}, void 0);
//#endregion
export { GlassCardInput as t };
