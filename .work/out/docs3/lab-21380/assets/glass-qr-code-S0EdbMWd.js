import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { bt as ownWidth, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
//#region src/components/liquid-glass/glass-qr-encoder.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var LEVELS = [
	"L",
	"M",
	"Q",
	"H"
];
/** As the format bits name them. */
var LEVEL_BITS = {
	L: 1,
	M: 0,
	Q: 3,
	H: 2
};
/** Bytes of error correction in each block, for versions 1 to 40. */
var ECC = {
	L: [
		7,
		10,
		15,
		20,
		26,
		18,
		20,
		24,
		30,
		18,
		20,
		24,
		26,
		30,
		22,
		24,
		28,
		30,
		28,
		28,
		28,
		28,
		30,
		30,
		26,
		28,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30
	],
	M: [
		10,
		16,
		26,
		18,
		24,
		16,
		18,
		22,
		22,
		26,
		30,
		22,
		22,
		24,
		24,
		28,
		28,
		26,
		26,
		26,
		26,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28,
		28
	],
	Q: [
		13,
		22,
		18,
		26,
		18,
		24,
		18,
		22,
		20,
		24,
		28,
		26,
		24,
		20,
		30,
		24,
		28,
		28,
		26,
		30,
		28,
		30,
		30,
		30,
		30,
		28,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30
	],
	H: [
		17,
		28,
		22,
		16,
		22,
		28,
		26,
		26,
		24,
		28,
		24,
		28,
		22,
		24,
		24,
		30,
		28,
		28,
		26,
		28,
		30,
		24,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30,
		30
	]
};
/** The number of blocks, for versions 1 to 40. */
var BLOCKS = {
	L: [
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		4,
		4,
		4,
		4,
		4,
		6,
		6,
		6,
		6,
		7,
		8,
		8,
		9,
		9,
		10,
		12,
		12,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		19,
		20,
		21,
		22,
		24,
		25
	],
	M: [
		1,
		1,
		1,
		2,
		2,
		4,
		4,
		4,
		5,
		5,
		5,
		8,
		9,
		9,
		10,
		10,
		11,
		13,
		14,
		16,
		17,
		17,
		18,
		20,
		21,
		23,
		25,
		26,
		28,
		29,
		31,
		33,
		35,
		37,
		38,
		40,
		43,
		45,
		47,
		49
	],
	Q: [
		1,
		1,
		2,
		2,
		4,
		4,
		6,
		6,
		8,
		8,
		8,
		10,
		12,
		16,
		12,
		17,
		16,
		18,
		21,
		20,
		23,
		23,
		25,
		27,
		29,
		34,
		34,
		35,
		38,
		40,
		43,
		45,
		48,
		51,
		53,
		56,
		59,
		62,
		65,
		68
	],
	H: [
		1,
		1,
		2,
		4,
		4,
		4,
		5,
		6,
		8,
		8,
		11,
		11,
		16,
		16,
		18,
		16,
		19,
		21,
		25,
		25,
		25,
		34,
		30,
		32,
		35,
		37,
		40,
		42,
		45,
		48,
		51,
		54,
		57,
		60,
		63,
		66,
		70,
		74,
		77,
		81
	]
};
/** All the bytes a version holds, error correction included. */
function bytesIn(version) {
	const marks = version > 1 ? Math.floor(version / 7) + 2 : 0;
	return (16 * version + 128) * version + 64 - (marks ? (25 * marks - 10) * marks - 55 : 0) - (version > 6 ? 36 : 0) >> 3;
}
var roomFor = (version, level) => bytesIn(version) - ECC[level][version - 1] * BLOCKS[level][version - 1];
var CAPITALS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
/** The three ways a run is written: its sign, and how many bits its length takes in versions 1–9, 10–26 and 27–40. */
var KINDS = [
	{
		sign: 1,
		length: [
			10,
			12,
			14
		]
	},
	{
		sign: 2,
		length: [
			9,
			11,
			13
		]
	},
	{
		sign: 4,
		length: [
			8,
			16,
			16
		]
	}
];
var DIGITS = 0;
var WORDS = 1;
var BYTES = 2;
/** Cuts a text into the runs that take the fewest bits. (A digit is a third of ten bits and a capital half of eleven: everything is counted in sixths.) */
function runsOf(text, span) {
	const letters = Array.from(text);
	const utf8 = new TextEncoder();
	const start = KINDS.map(({ length }) => (4 + length[span]) * 6);
	let cost = start.slice();
	const before = [];
	letters.forEach((letter, i) => {
		const each = [
			/^\d$/.test(letter) ? 20 : Infinity,
			CAPITALS.includes(letter) ? 33 : Infinity,
			utf8.encode(letter).length * 48
		];
		const from = KINDS.map((_, kind) => {
			let best = kind;
			if (i) KINDS.forEach((_, other) => {
				if (other !== kind && Math.ceil(cost[other] / 6) * 6 + start[kind] < (best === kind ? cost[kind] : Math.ceil(cost[best] / 6) * 6 + start[kind])) best = other;
			});
			return best;
		});
		cost = from.map((other, kind) => (other === kind ? cost[kind] : Math.ceil(cost[other] / 6) * 6 + start[kind]) + each[kind]);
		before.push(from);
	});
	const runs = [];
	let kind = cost.indexOf(Math.min(...cost));
	for (let i = letters.length - 1; i >= 0; i--) {
		if (runs[0]?.kind === kind) runs[0].text = letters[i] + runs[0].text;
		else runs.unshift({
			kind,
			text: letters[i]
		});
		kind = before[i][kind];
	}
	return runs;
}
/** The runs as bits. */
function bitsOf(runs, span) {
	const bits = [];
	const put = (value, length) => {
		for (let i = length - 1; i >= 0; i--) bits.push(value >> i & 1);
	};
	for (const { kind, text } of runs) {
		const bytes = kind === BYTES ? new TextEncoder().encode(text) : null;
		put(KINDS[kind].sign, 4);
		put(bytes ? bytes.length : text.length, KINDS[kind].length[span]);
		bytes?.forEach((byte) => put(byte, 8));
		if (kind === DIGITS) for (const part of text.match(/.{1,3}/g) ?? []) put(+part, part.length * 3 + 1);
		if (kind === WORDS) for (const pair of text.match(/.{1,2}/g) ?? []) {
			const [a, b] = [CAPITALS.indexOf(pair[0]), CAPITALS.indexOf(pair[1])];
			if (pair.length > 1) put(a * 45 + b, 11);
			else put(a, 6);
		}
	}
	return bits;
}
var POWER = /* @__PURE__ */ new Uint8Array(510);
var LOG = /* @__PURE__ */ new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) {
	POWER[i] = POWER[i + 255] = x;
	LOG[x] = i;
	x = x << 1 ^ (x & 128 ? 285 : 0);
}
var times = (a, b) => a && b ? POWER[LOG[a] + LOG[b]] : 0;
/** The bytes that put a block right, `length` of them. */
function correctionOf(data, length) {
	const divisor = new Uint8Array(length);
	divisor[length - 1] = 1;
	for (let i = 0; i < length; i++) for (let j = 0; j < length; j++) divisor[j] = times(divisor[j], POWER[i]) ^ (divisor[j + 1] ?? 0);
	const rest = new Uint8Array(length);
	for (const byte of data) {
		const by = byte ^ rest[0];
		rest.copyWithin(0, 1);
		rest[length - 1] = 0;
		for (let j = 0; j < length; j++) rest[j] ^= times(divisor[j], by);
	}
	return rest;
}
/** Fills the data up, cuts it into blocks and lays them through one another, a byte of each in turn. */
function codeOf(bits, version, level) {
	const room = roomFor(version, level);
	const data = new Uint8Array(room);
	bits.forEach((bit, i) => data[i >> 3] |= bit << 7 - (i & 7));
	for (let i = Math.ceil(Math.min(bits.length + 4, room * 8) / 8), odd = false; i < room; i++, odd = !odd) data[i] = odd ? 17 : 236;
	const blocks = BLOCKS[level][version - 1];
	const ecc = ECC[level][version - 1];
	const short = Math.floor(room / blocks);
	const long = room % blocks;
	let at = 0;
	const parts = Array.from({ length: blocks }, (_, i) => {
		const part = data.subarray(at, at += short + (i < blocks - long ? 0 : 1));
		return {
			part,
			fix: correctionOf(part, ecc)
		};
	});
	const code = [];
	for (let i = 0; i <= short; i++) for (const { part } of parts) if (i < part.length) code.push(part[i]);
	for (let i = 0; i < ecc; i++) for (const { fix } of parts) code.push(fix[i]);
	return code;
}
/** What each mask turns round. */
var MASKS = [
	(x, y) => (x + y) % 2 === 0,
	(_, y) => y % 2 === 0,
	(x) => x % 3 === 0,
	(x, y) => (x + y) % 3 === 0,
	(x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2 === 0,
	(x, y) => x * y % 2 + x * y % 3 === 0,
	(x, y) => (x * y % 2 + x * y % 3) % 2 === 0,
	(x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0
];
/** A number with the rest of its division behind it, which is how a camera knows that it has read it right. */
function guarded(value, by, length) {
	let rest = value;
	for (let i = 0; i < length; i++) rest = rest << 1 ^ (rest >> length - 1) * by;
	return value << length | rest;
}
/** Where the small marks lie, along either side. */
function marksOf(version) {
	if (version === 1) return [];
	const many = Math.floor(version / 7) + 2;
	const step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (many * 2 - 2)) * 2;
	return [6, ...Array.from({ length: many - 1 }, (_, i) => version * 4 + 10 - (many - 2 - i) * step)];
}
/** The code before a mask: the frame, and the bits along their way through what is left. */
function lay(code, version) {
	const size = version * 4 + 17;
	const modules = new Uint8Array(size * size);
	const bytes = new Int16Array(size * size).fill(-2);
	const put = (x, y, dark) => {
		if (x < 0 || y < 0 || x >= size || y >= size) return;
		modules[y * size + x] = +dark;
		bytes[y * size + x] = -1;
	};
	const square = (cx, cy, reach, dark) => {
		for (let dy = -reach; dy <= reach; dy++) for (let dx = -reach; dx <= reach; dx++) put(cx + dx, cy + dy, dark(Math.max(Math.abs(dx), Math.abs(dy))));
	};
	for (let i = 0; i < size; i++) {
		put(6, i, i % 2 === 0);
		put(i, 6, i % 2 === 0);
	}
	for (const [x, y] of [
		[3, 3],
		[size - 4, 3],
		[3, size - 4]
	]) square(x, y, 4, (ring) => ring !== 2 && ring !== 4);
	const marks = marksOf(version);
	const last = marks.length - 1;
	marks.forEach((x, i) => marks.forEach((y, j) => {
		if (!(!i && !j || !i && j === last || i === last && !j)) square(x, y, 2, (ring) => ring !== 1);
	}));
	setFormat(modules, size, 0, (x, y) => bytes[y * size + x] = -1);
	if (version > 6) {
		const bits = guarded(version, 7973, 12);
		for (let i = 0; i < 18; i++) {
			const [far, near] = [size - 11 + i % 3, i / 3 | 0];
			put(far, near, bits >> i & 1);
			put(near, far, bits >> i & 1);
		}
	}
	let i = 0;
	for (let right = size - 1; right > 0; right -= 2) {
		if (right === 6) right = 5;
		for (let step = 0; step < size; step++) for (const x of [right, right - 1]) {
			const at = (right + 1 & 2 ? step : size - 1 - step) * size + x;
			if (bytes[at] !== -2) continue;
			bytes[at] = i < code.length * 8 ? i >> 3 : -3;
			if (i < code.length * 8) modules[at] = code[i >> 3] >> 7 - (i & 7) & 1;
			i++;
		}
	}
	return {
		size,
		modules,
		bytes
	};
}
/** The level and the mask, written twice around the eyes. */
function setFormat(modules, size, format, seen) {
	const bits = guarded(format, 1335, 10) ^ 21522;
	const put = (x, y, dark) => {
		modules[y * size + x] = dark;
		seen?.(x, y);
	};
	for (let i = 0; i < 15; i++) {
		const bit = bits >> i & 1;
		if (i < 8) put(8, i < 6 ? i : i + 1, bit);
		else put(i === 8 ? 7 : 14 - i, 8, bit);
		if (i < 8) put(size - 1 - i, 8, bit);
		else put(8, size - 15 + i, bit);
	}
	put(8, size - 8, 1);
}
/** How much of it a camera could mistake: the standard's four counts (long runs, blocks of four, what looks like an eye, too much of one). */
function penaltyOf(modules, size) {
	let sum = 0;
	let dark = 0;
	for (const across of [true, false]) for (let a = 0; a < size; a++) {
		let run = 0;
		let last = -1;
		let seen = 0;
		for (let b = 0; b < size + 4; b++) {
			const now = b < size ? modules[across ? a * size + b : b * size + a] : 0;
			seen = (seen << 1 | now) & 2047;
			if (seen === 1488 || seen === 93) sum += 40;
			if (b >= size) continue;
			run = now === last ? run + 1 : 1;
			last = now;
			if (run === 5) sum += 3;
			else if (run > 5) sum++;
			if (across) dark += now;
			if (across && a && b) {
				if ((now + modules[a * size + b - 1] + modules[(a - 1) * size + b] + modules[(a - 1) * size + b - 1]) % 4 === 0) sum += 3;
			}
		}
	}
	return sum + Math.floor(Math.abs(dark * 100 / (size * size) - 50) / 5) * 10;
}
/**
* The smallest code that holds a text at this level (or a higher one, where that is free), or `null` for
* more than any code holds: 2953 bytes at `L`, 1273 at `H`. `least` is the smallest version it may be.
*/
function encodeQr(text, level = "M", least = 1) {
	if (text.length > 7089) return null;
	let bits = [];
	let version = 0;
	for (let v = least, span = -1; v <= 40 && !version; v++) {
		const next = v < 10 ? 0 : v < 27 ? 1 : 2;
		if (next !== span) bits = bitsOf(runsOf(text, span = next), span);
		if (bits.length <= roomFor(v, level) * 8) version = v;
	}
	if (!version) return null;
	const best = LEVELS.filter((other) => LEVELS.indexOf(other) >= LEVELS.indexOf(level) && bits.length <= roomFor(version, other) * 8).at(-1);
	const { size, modules: bare, bytes } = lay(codeOf(bits, version, best), version);
	let fewest = Infinity;
	let chosen = {
		mask: 0,
		modules: bare
	};
	MASKS.forEach((turns, mask) => {
		const modules = bare.map((dark, i) => bytes[i] !== -1 && turns(i % size, i / size | 0) ? 1 - dark : dark);
		setFormat(modules, size, LEVEL_BITS[best] << 3 | mask);
		const penalty = penaltyOf(modules, size);
		if (penalty < fewest) {
			fewest = penalty;
			chosen = {
				mask,
				modules
			};
		}
	});
	return {
		size,
		version,
		level: best,
		...chosen,
		bytes: bytes.map((byte) => Math.max(-1, byte)),
		repairs: ECC[best][version - 1] >> 1,
		blocks: BLOCKS[best][version - 1]
	};
}
/** Whether a square lies in the hole in the middle, `hole` squares wide. */
var inHole = (qr, hole, x, y) => Math.max(Math.abs(x - (qr.size - 1) / 2), Math.abs(y - (qr.size - 1) / 2)) < hole / 2;
/** How much of what the code can put right a hole in its middle uses up, in the block it hurts most: 1 is all of it. Every byte it touches counts as lost. */
function qrDamage(qr, hole) {
	const lost = new Set(qr.bytes.filter((_, i) => inHole(qr, hole, i % qr.size, i / qr.size | 0)));
	lost.delete(-1);
	const data = roomFor(qr.version, qr.level);
	const short = Math.floor(data / qr.blocks);
	const long = data % qr.blocks;
	const hurt = new Array(qr.blocks).fill(0);
	for (const byte of lost) {
		const whole = short * qr.blocks;
		const block = byte < whole ? byte % qr.blocks : byte < data ? qr.blocks - long + byte - whole : (byte - data) % qr.blocks;
		hurt[block]++;
	}
	return Math.max(...hurt) / qr.repairs;
}
/** How round a corner is where the dark ends, and where two arms of it meet (in squares). */
var ROUND = {
	out: .5,
	in: .3
};
/** An eye: 7 squares wide, the hole in it 5, its middle 3. */
var EYE = [
	{
		inset: 0,
		r: 2.25,
		out: true
	},
	{
		inset: 1,
		r: 1.25,
		out: false
	},
	{
		inset: 2,
		r: 1,
		out: true
	}
];
/** East, south, west, north: the way along an edge with the dark on the right. */
var WAYS = [
	[1, 0],
	[0, 1],
	[-1, 0],
	[0, -1]
];
/** A number as a path needs it. */
var n = (value) => String(Math.round(value * 100) / 100).replace(/^(-?)0\./, "$1.");
/** One line around the dark, through these corners. (In steps from where it is, which takes half the letters.) */
function around(corners) {
	const [{ x, y, way, r }] = corners;
	let path = `M${n(x - WAYS[way][0] * r)} ${n(y - WAYS[way][1] * r)}`;
	corners.forEach(({ x, y, way, out, r }, i) => {
		const [ax, ay] = WAYS[way];
		const [bx, by] = WAYS[(way + (out ? 1 : 3)) % 4];
		path += `a${n(r)} ${n(r)} 0 0 ${+out} ${n((ax + bx) * r)} ${n((ay + by) * r)}`;
		const next = corners[i + 1];
		const on = next ? Math.abs(next.x - x + next.y - y) - r - next.r : 0;
		if (on > .001) path += `${bx ? "h" : "v"}${n(on * (bx || by))}`;
	});
	return `${path}z`;
}
var eyeAt = (left, top) => EYE.map(({ inset, r, out }) => {
	return around((out ? [
		[
			1,
			0,
			0
		],
		[
			1,
			1,
			1
		],
		[
			0,
			1,
			2
		],
		[
			0,
			0,
			3
		]
	] : [
		[
			0,
			1,
			1
		],
		[
			1,
			1,
			0
		],
		[
			1,
			0,
			3
		],
		[
			0,
			0,
			2
		]
	]).map(([x, y, way]) => ({
		x: left + inset + x * (7 - 2 * inset),
		y: top + inset + y * (7 - 2 * inset),
		way,
		out,
		r
	})));
}).join("");
/**
* The code as outlines, from its middle out: `rings` paths of what lies about as far from the middle, the
* last of them the three eyes. Squares that touch are one shape, so no hairline shows between them. All of
* them together (`join('')`) are the whole code. It has its quiet zone: the viewBox is `size + 8` wide.
*/
function drawQr(qr, hole = 0, rings = 12) {
	const { size, modules } = qr;
	const eye = (x, y) => (x < 7 || x > size - 8) && (y < 7 || y > size - 8) && !(x > size - 8 && y > size - 8);
	const dark = (x, y) => x >= 0 && y >= 0 && x < size && y < size && modules[y * size + x] === 1 && !eye(x, y) && !inHole(qr, hole, x, y);
	const shape = new Int16Array(size * size).fill(-1);
	const ringOf = [];
	const middle = (size - 1) / 2;
	for (let i = 0; i < size * size; i++) {
		if (shape[i] >= 0 || !dark(i % size, i / size | 0)) continue;
		const all = [i];
		shape[i] = ringOf.length;
		let far = 0;
		for (const at of all) {
			const [x, y] = [at % size, at / size | 0];
			far += Math.hypot(x - middle, y - middle);
			for (const [dx, dy] of WAYS) {
				const next = (y + dy) * size + x + dx;
				if (!dark(x + dx, y + dy) || shape[next] >= 0) continue;
				shape[next] = ringOf.length;
				all.push(next);
			}
		}
		ringOf.push(Math.min(rings - 2, Math.floor(far / all.length / (middle * Math.SQRT2) * (rings - 1))));
	}
	const paths = new Array(rings).fill("");
	const walked = new Uint8Array(size * size);
	for (let i = 0; i < size * size; i++) {
		let [x, y] = [i % size, i / size | 0];
		if (shape[i] < 0 || dark(x, y - 1) || walked[i]) continue;
		const corners = [];
		let way = 0;
		do {
			if (way === 0) walked[y * size + x] = 1;
			const [fx, fy] = WAYS[way];
			const [lx, ly] = WAYS[(way + 3) % 4];
			const corner = {
				x: 4 + x + .5 + (fx + lx) / 2,
				y: 4 + y + .5 + (fy + ly) / 2,
				way
			};
			if (!dark(x + fx, y + fy)) {
				corners.push({
					...corner,
					out: true,
					r: ROUND.out
				});
				way = (way + 1) % 4;
			} else {
				x += fx;
				y += fy;
				if (dark(x + lx, y + ly)) {
					corners.push({
						...corner,
						out: false,
						r: ROUND.in
					});
					x += lx;
					y += ly;
					way = (way + 3) % 4;
				}
			}
		} while (way !== 0 || y * size + x !== i);
		paths[ringOf[shape[i]]] += around(corners);
	}
	paths[rings - 1] = eyeAt(4, 4) + eyeAt(4 + size - 7, 4) + eyeAt(4, 4 + size - 7);
	return paths;
}
//#endregion
//#region src/components/liquid-glass/glass-qr-code.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-qr-code.tsx";
var sizes = {
	sm: "w-32",
	md: "w-48",
	lg: "w-64"
};
/**
* The two colours, as far apart as a camera needs: 4.5:1 for any pair. A colour's light (its Y) is brought down
* to `dark`, or up to `light` by mixing in white, and no further, so one that will do is left as it is. In CSS
* alone: a colour from a variable is right too, and the server's page already is. (A browser that cannot do
* sums with a colour shows the one it was given.)
*/
var Y = {
	dark: .137,
	darkOnWhite: .181,
	light: .803
};
var darkened = (color, most) => {
	const part = (axis) => `calc(${axis} * min(1, ${most} / max(y, 0.0001)))`;
	return `color(from ${color} xyz-d65 ${part("x")} ${part("y")} ${part("z")} / 1)`;
};
var lightened = (color) => {
	const part = (axis, white) => `calc(${axis} + (${white} - ${axis}) * max(0, (${Y.light} - y) / max(1 - y, 0.0001)))`;
	return `color(from ${color} xyz-d65 ${part("x", .9505)} ${part("y", 1)} ${part("z", 1.089)} / 1)`;
};
/** The hole for a mark: how much of the side it may take, and how much of what the code can put right (qrDamage). */
var HOLE = {
	side: .3,
	damage: .65
};
/** With a mark a code is at least of version 3: in a smaller one the hole would be too small to show anything. */
var LEAST = 3;
function holeOf(qr) {
	let hole = 0;
	for (let wide = 3; wide / qr.size <= HOLE.side; wide += 2) if (qrDamage(qr, wide) <= HOLE.damage) hole = wide;
	return hole;
}
/** Each ring sets off this long after the one inside it (ms). */
var STEP = 30;
/** It swells up to its size as POP does, about the middle of the code. (`transform`, not `scale`: on a shape in an SVG only the first is the same everywhere.) */
var RIPPLE = "origin-center [transform-box:view-box] [transition:opacity_.2s_ease-out_var(--glass-qr-at),transform_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)_var(--glass-qr-at)] motion-reduce:[transition:opacity_.2s_ease-out] starting:opacity-0 motion-safe:starting:[transform:scale(0.92)] [[data-glass-qr-unseen]>*>&]:opacity-0 [[data-glass-qr-unseen]>*>&]:[transition:none]! motion-safe:[[data-glass-qr-unseen]>*>&]:[transform:scale(0.92)] print:opacity-100! print:[transform:none]!";
function GlassQrCode({ value, size = "md", level = "M", mark, color, background, label = "QR code", download, downloadLabel = "Download", errorLabel = "Too long for a QR code", className = "", style, ref, ...rest }) {
	const marked = mark !== void 0 && mark !== null && mark !== false;
	const { qr, hole, rings } = (0, import_react.useMemo)(() => {
		const qr = marked ? encodeQr(value, "H", LEAST) : encodeQr(value, level);
		const hole = qr && marked ? holeOf(qr) : 0;
		return {
			qr,
			hole,
			rings: qr ? drawQr(qr, hole) : []
		};
	}, [
		value,
		level,
		marked
	]);
	const wide = (qr?.size ?? 21) + 8;
	const sheet = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = sheet.current;
		if (!el) return;
		const { top, bottom } = el.getBoundingClientRect();
		if (bottom > 0 && top < innerHeight) return;
		el.setAttribute("data-glass-qr-unseen", "");
		const watch = new IntersectionObserver((entries) => {
			if (!entries.some((entry) => entry.isIntersecting)) return;
			el.removeAttribute("data-glass-qr-unseen");
			watch.disconnect();
		}, { threshold: .25 });
		watch.observe(el);
		return () => {
			watch.disconnect();
			el.removeAttribute("data-glass-qr-unseen");
		};
	}, []);
	const width = ownWidth(className) ? "" : sizes[size];
	const corners = /(^|\s)!?rounded-/.test(className);
	const ink = color ? darkened(color, background ? Y.dark : Y.darkOnWhite) : "#000";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref,
		className: `inline-flex shrink-0 flex-col items-center gap-3 align-top ${width} ${className}`,
		style: {
			borderRadius: corners ? void 0 : `${6.25 / wide * 100}%`,
			...style
		},
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: sheet,
			"data-glass-qr": "",
			...qr && value ? {
				role: "img",
				"aria-label": label
			} : {},
			className: "relative grid aspect-square w-full place-items-center overflow-clip rounded-[inherit] bg-white text-black shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] forced-color-adjust-none [print-color-adjust:exact]",
			style: { backgroundColor: background ? lightened(background) : "#fff" },
			children: [qr ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				"aria-hidden": value ? void 0 : true,
				viewBox: `0 0 ${wide} ${wide}`,
				className: "block w-full",
				children: (value ? rings : rings.slice(-1)).map((d, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
					d,
					fill: color ?? "#000",
					fillOpacity: value ? void 0 : .12,
					style: {
						fill: ink,
						"--glass-qr-at": `${i * STEP}ms`
					},
					className: RIPPLE
				}, value ? i : "none", false, {
					fileName: _jsxFileName,
					lineNumber: 164,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 162,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "p-4 text-center text-[13px] leading-[18px] font-medium text-pretty text-neutral-600",
				children: errorLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 168,
				columnNumber: 11
			}, this), hole > 0 && value && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-qr-mark": "",
				className: "absolute grid aspect-square place-items-center overflow-clip [transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] starting:opacity-0 motion-safe:starting:scale-[0.92] [[data-glass-qr-unseen]>&]:opacity-0 [[data-glass-qr-unseen]>&]:[transition:none]! motion-safe:[[data-glass-qr-unseen]>&]:scale-[0.92] motion-reduce:[transition:opacity_.2s_ease-out] print:scale-100! print:opacity-100! [&>:is(svg,img)]:size-full [&>img]:object-contain",
				style: {
					width: `${(hole - 1) / wide * 100}%`,
					color: ink
				},
				children: mark
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 171,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 152,
			columnNumber: 7
		}, this), download !== void 0 && qr && value && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "download" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 182,
				columnNumber: 38
			}, this),
			iconPosition: "start",
			onClick: () => saveQrCode(sheet.current, download),
			children: downloadLabel
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 182,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 145,
		columnNumber: 5
	}, this);
}
/** The picture is at least this wide (px): every square of the code is a whole number of them. */
var PICTURE = 1024;
/** The mark, in a file for print (px). */
var MARK = 1024;
/** A colour as the page shows it, in the one way every program knows. */
function hexOf(color) {
	const ctx = document.createElement("canvas").getContext("2d");
	if (!ctx) return "#000000";
	ctx.fillStyle = color;
	ctx.fillRect(0, 0, 1, 1);
	return `#${Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3), (part) => part.toString(16).padStart(2, "0")).join("")}`;
}
function canvasOf(width, height) {
	const canvas = Object.assign(document.createElement("canvas"), {
		width,
		height
	});
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("No canvas here.");
	return {
		canvas,
		ctx
	};
}
/** The mark as a picture, drawn again until every picture in it has come. (One from another site is left out unless that site allows it: a canvas could not be saved after.) */
async function pictureOf(mark, box) {
	const { canvas, ctx } = canvasOf(MARK, Math.round(MARK * box.height / box.width));
	let late = true;
	while (late) {
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.scale(MARK / box.width, MARK / box.width);
		late = await new Promise((done) => {
			drawDom(ctx, mark, {
				origin: box,
				onStale: () => done(true)
			});
			setTimeout(done, 200, false);
		});
	}
	return canvas;
}
/**
* Saves the code drawn in this element, as the visitor sees it: with its colours and its mark, square, its
* quiet zone around it. The end of the name says what it is: a picture (`.png`), or an `.svg` for print.
*/
async function saveQrCode(code, file = "qr-code.png") {
	const sheet = code?.matches("[data-glass-qr]") ? code : code?.querySelector("[data-glass-qr]");
	const paths = Array.from(sheet?.querySelectorAll(":scope > svg > path") ?? []);
	const svg = paths[0]?.ownerSVGElement;
	if (!sheet || !svg) throw new Error("There is no QR code in this element.");
	const wide = svg.viewBox.baseVal.width;
	const d = paths.map((path) => path.getAttribute("d")).join("");
	const ground = hexOf(getComputedStyle(sheet).backgroundColor);
	const ink = hexOf(getComputedStyle(paths[0]).fill);
	const mark = sheet.querySelector("[data-glass-qr-mark]");
	const box = mark?.getBoundingClientRect();
	const around = sheet.getBoundingClientRect();
	const unit = around.width / wide;
	const seen = mark && box?.width ? {
		picture: await pictureOf(mark, box),
		at: [
			(box.left - around.left) / unit,
			(box.top - around.top) / unit,
			box.width / unit,
			box.height / unit
		]
	} : null;
	let blob;
	if (/\.svg$/i.test(file)) {
		const [x, y, w, h] = seen?.at ?? [];
		const image = seen ? `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${seen.picture.toDataURL("image/png")}"/>` : "";
		blob = new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${PICTURE}" height="${PICTURE}" viewBox="0 0 ${wide} ${wide}"><path fill="${ground}" d="M0 0h${wide}v${wide}H0z"/><path fill="${ink}" d="${d}"/>${image}</svg>`], { type: "image/svg+xml" });
	} else {
		const scale = Math.ceil(PICTURE / wide);
		const { canvas, ctx } = canvasOf(wide * scale, wide * scale);
		ctx.scale(scale, scale);
		ctx.fillStyle = ground;
		ctx.fillRect(0, 0, wide, wide);
		ctx.fillStyle = ink;
		ctx.fill(new Path2D(d));
		if (seen) ctx.drawImage(seen.picture, ...seen.at);
		blob = await new Promise((done) => canvas.toBlob(done));
	}
	if (!blob) throw new Error("The browser did not make the picture.");
	const link = Object.assign(document.createElement("a"), {
		href: URL.createObjectURL(blob),
		download: file
	});
	link.click();
	setTimeout(() => URL.revokeObjectURL(link.href), 6e4);
}
//#endregion
export { saveQrCode as n, GlassQrCode as t };
