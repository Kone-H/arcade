// @ts-check

/**
 * Animation length in ms, or 0 when the user asks for reduced motion.
 * @param {number} ms
 * @returns {number}
 */
export function motion(ms) {
	const reduce =
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	return reduce ? 0 : ms;
}