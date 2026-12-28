//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/motion/rubber-band.js
var iosRubberBandCoefficient = .55;
function rubberBand(overshoot, dimension, coefficient = iosRubberBandCoefficient) {
	if (overshoot <= 0) return 0;
	return (1 - 1 / (overshoot * coefficient / dimension + 1)) * dimension;
}
function rubberBandInverse(shown, dimension, coefficient = iosRubberBandCoefficient) {
	if (shown <= 0) return 0;
	return (1 / (1 - Math.min(shown / dimension, .999999)) - 1) * dimension / coefficient;
}
function rubberBandSlope(overshoot, dimension, coefficient = iosRubberBandCoefficient) {
	if (overshoot <= 0) return 1;
	const base = overshoot * coefficient / dimension + 1;
	return coefficient / (base * base);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/motion/velocity.js
var defaults = {
	/** How far back samples count, in ms before the newest. Defaults to 70. */
	horizon: 70,
	/** How old the newest sample can be, in ms, before the pointer counts as stopped and reads 0. Defaults to 40. */
	staleAfter: 40,
	/** The fastest the tracker reads, in px/ms either way. Defaults to 8. */
	maxSpeed: 8,
	/** How many samples it keeps. Defaults to 20, enough for the horizon at 240 Hz. */
	capacity: 20
};
function leastSquaresVelocity(times, positions, start = 0, end = times.length) {
	const count = end - start;
	if (count < 2) return 0;
	const newest = times[end - 1];
	if (count < 4) return linearSlope(times, positions, start, end);
	let s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0;
	let x0 = 0, x1 = 0, x2 = 0;
	for (let index = start; index < end; index++) {
		const t = times[index] - newest;
		const x = positions[index];
		const t2 = t * t;
		s0 += 1;
		s1 += t;
		s2 += t2;
		s3 += t2 * t;
		s4 += t2 * t2;
		x0 += x;
		x1 += x * t;
		x2 += x * t2;
	}
	const determinant = s0 * (s2 * s4 - s3 * s3) - s1 * (s1 * s4 - s3 * s2) + s2 * (s1 * s3 - s2 * s2);
	if (Math.abs(determinant) < 1e-9) return linearSlope(times, positions, start, end);
	return (s0 * (x1 * s4 - s3 * x2) - x0 * (s1 * s4 - s3 * s2) + s2 * (s1 * x2 - x1 * s2)) / determinant;
}
function linearSlope(times, positions, start, end) {
	let meanTime = 0, meanPosition = 0;
	const count = end - start;
	for (let index = start; index < end; index++) {
		meanTime += times[index] / count;
		meanPosition += positions[index] / count;
	}
	let covariance = 0, variance = 0;
	for (let index = start; index < end; index++) {
		const dt = times[index] - meanTime;
		covariance += dt * (positions[index] - meanPosition);
		variance += dt * dt;
	}
	return variance > 0 ? covariance / variance : 0;
}
function createVelocityTracker(options = {}) {
	const { horizon, staleAfter, maxSpeed, capacity } = {
		...defaults,
		...options
	};
	const times = new Float64Array(capacity);
	const positions = new Float64Array(capacity);
	const windowTimes = new Float64Array(capacity);
	const windowPositions = new Float64Array(capacity);
	let count = 0;
	let newestIndex = -1;
	function add(time, position) {
		if (count > 0 && time <= times[newestIndex]) return;
		newestIndex = (newestIndex + 1) % capacity;
		times[newestIndex] = time;
		positions[newestIndex] = position;
		count = Math.min(count + 1, capacity);
	}
	function velocity(now) {
		if (count < 2) return 0;
		const newest = times[newestIndex];
		if (now - newest > staleAfter) return 0;
		let windowCount = 0;
		for (let age = count - 1; age >= 0; age--) {
			const index = (newestIndex - age + capacity) % capacity;
			if (newest - times[index] > horizon) continue;
			windowTimes[windowCount] = times[index];
			windowPositions[windowCount] = positions[index];
			windowCount++;
		}
		const fitted = leastSquaresVelocity(windowTimes, windowPositions, 0, windowCount);
		return Math.max(-maxSpeed, Math.min(maxSpeed, fitted));
	}
	function reset() {
		count = 0;
		newestIndex = -1;
	}
	return {
		add,
		velocity,
		reset
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/motion/projection.js
function projectDistance(velocity, rate) {
	return velocity * rate / (1 - rate);
}
function chooseSnapTarget(input) {
	const { extent, velocity, candidates } = input;
	if (Math.abs(velocity) < input.minFlingVelocity) return nearestIndex(candidates, extent);
	const projected = extent + projectDistance(velocity, input.rate);
	const nextInDirection = firstBeyond(candidates, extent, Math.sign(velocity));
	let target = nearestIndex(candidates, projected);
	if ((velocity > 0 ? candidates[target] <= extent + .5 : candidates[target] >= extent - .5) && nextInDirection !== -1) target = nextInDirection;
	if (!input.skipSnapPoints && nextInDirection !== -1) target = velocity > 0 ? Math.min(target, nextInDirection) : Math.max(target, nextInDirection);
	return target;
}
function nearestIndex(candidates, value) {
	let best = 0;
	for (let index = 1; index < candidates.length; index++) if (Math.abs(candidates[index] - value) < Math.abs(candidates[best] - value)) best = index;
	return best;
}
function firstBeyond(candidates, extent, direction) {
	if (direction > 0) return candidates.findIndex((candidate) => candidate > extent + .5);
	for (let index = candidates.length - 1; index >= 0; index--) if (candidates[index] < extent - .5) return index;
	return -1;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/motion/spring.js
function solveSpring(response, dampingRatio, displacement, velocity) {
	const omega = 2 * Math.PI / (response * 1e3);
	const zeta = dampingRatio;
	if (Math.abs(zeta - 1) < 1e-6) return criticallyDamped(omega, displacement, velocity);
	if (zeta < 1) return underdamped(omega, zeta, displacement, velocity);
	return overdamped(omega, zeta, displacement, velocity);
}
function underdamped(omega, zeta, x0, v0) {
	const decay = zeta * omega;
	const damped = omega * Math.sqrt(1 - zeta * zeta);
	const b = (v0 + decay * x0) / damped;
	return {
		position: (t) => Math.exp(-decay * t) * (x0 * Math.cos(damped * t) + b * Math.sin(damped * t)),
		velocity: (t) => {
			const cos = Math.cos(damped * t);
			const sin = Math.sin(damped * t);
			return Math.exp(-decay * t) * ((b * damped - decay * x0) * cos - (x0 * damped + decay * b) * sin);
		}
	};
}
function criticallyDamped(omega, x0, v0) {
	const b = v0 + omega * x0;
	return {
		position: (t) => Math.exp(-omega * t) * (x0 + b * t),
		velocity: (t) => Math.exp(-omega * t) * (b - omega * (x0 + b * t))
	};
}
function overdamped(omega, zeta, x0, v0) {
	const root = Math.sqrt(zeta * zeta - 1);
	const fast = -omega * (zeta + root);
	const slow = -omega * (zeta - root);
	const slowWeight = (v0 - fast * x0) / (slow - fast);
	const fastWeight = x0 - slowWeight;
	return {
		position: (t) => slowWeight * Math.exp(slow * t) + fastWeight * Math.exp(fast * t),
		velocity: (t) => slowWeight * slow * Math.exp(slow * t) + fastWeight * fast * Math.exp(fast * t)
	};
}
function settleTime(solver, { positionTolerance = .5, velocityTolerance = .02, step = 1, limit = 1e4 } = {}) {
	for (let t = 0; t <= limit; t += step) if (Math.abs(solver.position(t)) <= positionTolerance && Math.abs(solver.velocity(t)) <= velocityTolerance) return t;
	return limit;
}
function springLinearEasing(solver, from, to, duration, step = 1e3 / 120) {
	const distance = to - from;
	if (Math.abs(distance) < 1e-6) return "linear";
	const stops = [];
	for (let t = 0; t < duration; t += step) stops.push(round(1 + solver.position(t) / distance));
	stops.push("1");
	return `linear(${stops.join(", ")})`;
}
function round(value) {
	return String(Math.round(value * 1e4) / 1e4);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/motion/machine.js
var none = [];
var nudgeVelocity = 1;
function initialState(extent, restingIndex) {
	return {
		phase: "idle",
		extent,
		restingIndex
	};
}
function next(state, event, config) {
	switch (event.type) {
		case "down": return onDown(state, event, config);
		case "move": return onMove(state, event, config);
		case "up": return onUp(state, event, config);
		case "settled": return onSettled(state);
		case "rest": return onRest(state, event, config);
		case "snap-to": return onSnapTo(state, event, config);
		case "nudge": return onNudge(state, event, config);
		case "close": return settleTo(state, config, {
			targetIndex: -1,
			motion: currentMotion(state, event.time),
			time: event.time,
			reason: "imperative",
			outcome: {
				type: "dismiss",
				reason: "imperative"
			}
		});
	}
}
function currentMotion(state, time) {
	if (state.phase !== "settling") return {
		extent: state.extent,
		velocity: 0
	};
	const solver = solveSpring(state.response, state.dampingRatio, state.from - state.to, state.velocity);
	const elapsed = Math.max(0, time - state.startTime);
	return {
		extent: state.to + solver.position(elapsed),
		velocity: solver.velocity(elapsed)
	};
}
function onDown(state, event, config) {
	const slop = event.pointer === "mouse" ? config.physics.mouseSlop : config.physics.touchSlop;
	if (state.phase === "idle" && state.restingIndex >= 0) return {
		state: {
			...state,
			phase: "pending",
			originX: event.x,
			originY: event.y,
			slop
		},
		effects: none
	};
	if (state.phase !== "settling") return {
		state,
		effects: none
	};
	const { extent } = currentMotion(state, event.time);
	return {
		state: {
			phase: "dragging",
			extent,
			restingIndex: state.restingIndex,
			anchorY: event.y,
			anchorExtent: unconstrainExtent(extent, config),
			lastY: event.y,
			isScrollingContent: false
		},
		effects: [{
			type: "move",
			extent
		}]
	};
}
function onMove(state, event, config) {
	if (state.phase === "pending") return leavePending(state, event, config);
	if (state.phase === "scrolling" && config.contentScroll) return config.contentScroll.move(state, event);
	if (state.phase === "dragging") return drag(state, event, config);
	return {
		state,
		effects: none
	};
}
function leavePending(state, event, config) {
	const dx = event.x - state.originX;
	const dy = event.y - state.originY;
	if (Math.max(Math.abs(dx), Math.abs(dy)) < state.slop) return {
		state,
		effects: none
	};
	if (Math.abs(dx) > Math.abs(dy)) return {
		state: initialState(state.extent, state.restingIndex),
		effects: none
	};
	const scrolling = config.contentScroll?.claim(state, event, dy < 0, config);
	if (scrolling) return {
		state: scrolling,
		effects: none
	};
	const dragging = {
		...startDragging(state, state.originY + Math.sign(dy) * state.slop),
		lastY: event.y
	};
	const extent = constrainExtent(dragging.anchorExtent + (dragging.anchorY - event.y), config);
	return {
		state: {
			...dragging,
			extent
		},
		effects: [{
			type: "move",
			extent
		}]
	};
}
function startDragging(state, y) {
	return {
		phase: "dragging",
		extent: state.extent,
		restingIndex: state.restingIndex,
		anchorY: y,
		anchorExtent: state.extent,
		lastY: y,
		isScrollingContent: false
	};
}
function drag(state, event, config) {
	const delta = state.lastY - event.y;
	const anchor = state.isScrollingContent ? {
		anchorY: state.lastY,
		anchorExtent: state.extent
	} : state;
	const fingerExtent = anchor.anchorExtent + (anchor.anchorY - event.y);
	const scrolled = config.contentScroll?.drag(state, event, delta, fingerExtent, config);
	if (scrolled) return scrolled;
	const extent = constrainExtent(fingerExtent, config);
	return {
		state: {
			...state,
			anchorY: anchor.anchorY,
			anchorExtent: anchor.anchorExtent,
			extent,
			lastY: event.y,
			isScrollingContent: false
		},
		effects: [{
			type: "move",
			extent
		}]
	};
}
function onUp(state, event, config) {
	if (state.phase === "pending" || state.phase === "scrolling") return {
		state: initialState(state.extent, state.restingIndex),
		effects: none
	};
	if (state.phase !== "dragging") return {
		state,
		effects: none
	};
	const released = config.contentScroll?.release(state, event, config);
	if (released) return released;
	const velocity = -event.velocity * bandSlope(state.extent, config);
	const candidates = [0, ...snapExtents(config)];
	const physics = config.physics;
	const target = {
		candidates,
		rate: physics.projectionRate,
		minFlingVelocity: physics.minFlingVelocity,
		skipSnapPoints: physics.skipSnapPoints
	};
	const candidate = chooseSnapTarget({
		...target,
		extent: state.extent,
		velocity
	});
	const release = {
		motion: {
			extent: state.extent,
			velocity
		},
		time: event.time,
		reason: "swipe"
	};
	if (config.dismissible) {
		if (candidate > 0) return settleTo(state, config, {
			...release,
			targetIndex: candidate - 1
		});
		return settleTo(state, config, {
			...release,
			targetIndex: -1,
			outcome: {
				type: "dismiss",
				reason: "swipe"
			}
		});
	}
	const fingerExtent = state.anchorExtent + (state.anchorY - state.lastY);
	const wouldDismiss = chooseSnapTarget({
		...target,
		extent: fingerExtent,
		velocity: -event.velocity
	}) === 0;
	const index = Math.max(0, candidate - 1);
	if (!wouldDismiss) return settleTo(state, config, {
		...release,
		targetIndex: index
	});
	return settleTo(state, config, {
		...release,
		targetIndex: 0,
		outcome: {
			type: "attempt-dismiss",
			reason: "swipe"
		}
	});
}
function onSettled(state) {
	if (state.phase !== "settling") return {
		state,
		effects: none
	};
	return {
		state: initialState(state.to, state.targetIndex),
		effects: none
	};
}
function onRest(state, event, config) {
	if (event.extent < 1 && config.dismissible) return {
		state: initialState(0, -1),
		effects: [{
			type: "dismiss",
			reason: "swipe"
		}]
	};
	const index = nearestIndex(snapExtents(config), event.extent);
	const effects = index === state.restingIndex ? [] : [{
		type: "snap",
		id: config.snapPoints[index].id,
		reason: "swipe"
	}];
	return {
		state: initialState(event.extent, index),
		effects
	};
}
function onSnapTo(state, event, config) {
	const index = config.snapPoints.findIndex((point) => point.id === event.id);
	if (index === -1 || state.phase === "dragging") return {
		state,
		effects: none
	};
	return settleTo(state, config, {
		targetIndex: index,
		motion: currentMotion(state, event.time),
		time: event.time,
		reason: event.reason
	});
}
function onNudge(state, event, config) {
	if (state.phase !== "idle" || state.restingIndex < 0) return {
		state,
		effects: none
	};
	return settleTo(state, config, {
		targetIndex: state.restingIndex,
		motion: {
			extent: state.extent,
			velocity: -nudgeVelocity
		},
		time: event.time,
		reason: "imperative"
	});
}
function settleTo(state, config, options) {
	const { targetIndex, motion, time, reason } = options;
	const physics = config.physics;
	const to = targetIndex < 0 ? 0 : config.snapPoints[targetIndex].extent;
	const dampingRatio = Math.abs(motion.velocity) >= physics.minFlingVelocity ? physics.momentumDampingRatio : physics.dampingRatio;
	const settling = {
		phase: "settling",
		extent: motion.extent,
		restingIndex: state.restingIndex,
		targetIndex,
		from: motion.extent,
		to,
		velocity: motion.velocity,
		response: physics.response,
		dampingRatio,
		startTime: time
	};
	const effects = [{
		type: "settle",
		from: motion.extent,
		to,
		velocity: motion.velocity,
		response: physics.response,
		dampingRatio
	}];
	if (targetIndex >= 0 && targetIndex !== state.restingIndex) effects.push({
		type: "snap",
		id: config.snapPoints[targetIndex].id,
		reason
	});
	if (options.outcome) effects.push(options.outcome);
	return {
		state: settling,
		effects
	};
}
function constrainExtent(fingerExtent, config) {
	const largest = largestExtent(config);
	const { coefficient, dimension } = band(config);
	if (fingerExtent > largest) return largest + rubberBand(fingerExtent - largest, dimension, coefficient);
	if (config.dismissible) return Math.max(0, fingerExtent);
	const smallest = config.snapPoints[0].extent;
	if (fingerExtent < smallest) return smallest - rubberBand(smallest - fingerExtent, dimension, coefficient);
	return fingerExtent;
}
function unconstrainExtent(extent, config) {
	const largest = largestExtent(config);
	const { coefficient, dimension } = band(config);
	if (extent > largest) return largest + rubberBandInverse(extent - largest, dimension, coefficient);
	const smallest = config.snapPoints[0].extent;
	if (!config.dismissible && extent < smallest) return smallest - rubberBandInverse(smallest - extent, dimension, coefficient);
	return extent;
}
function band(config) {
	return {
		coefficient: config.physics.rubberBand,
		dimension: config.physics.rubberBandDimension ?? config.dimension
	};
}
function bandSlope(extent, config) {
	const { coefficient, dimension } = band(config);
	const largest = largestExtent(config);
	const smallest = config.snapPoints[0].extent;
	const overshoot = extent > largest ? extent - largest : !config.dismissible && extent < smallest ? smallest - extent : 0;
	if (overshoot <= 0) return 1;
	return rubberBandSlope(rubberBandInverse(overshoot, dimension, coefficient), dimension, coefficient);
}
function largestExtent(config) {
	return config.snapPoints[config.snapPoints.length - 1].extent;
}
function snapExtents(config) {
	return config.snapPoints.map((point) => point.extent);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/motion/physics.js
var sheetPhysics = { ios: {
	response: .34,
	dampingRatio: 1,
	momentumDampingRatio: .88,
	projectionRate: .99,
	minFlingVelocity: .5,
	skipSnapPoints: true,
	rubberBand: 1.9,
	rubberBandDimension: 24,
	touchSlop: 8,
	mouseSlop: 4,
	dim: .2,
	velocityHorizon: 70
} };
//#endregion
export { startDragging as a, springLinearEasing as c, createVelocityTracker as d, next as i, nearestIndex as l, initialState as n, settleTime as o, largestExtent as r, solveSpring as s, sheetPhysics as t, projectDistance as u };
