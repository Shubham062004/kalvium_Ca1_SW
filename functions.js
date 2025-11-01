/**
 * Convert a string to Title Case: first letter of each word uppercase, rest lowercase.
 * Keeps existing non-letter characters (punctuation) in place.
 *
 * Examples:
 *  - "hello WORLD" -> "Hello World"
 *  - "o'reilly" -> "O'Reilly"
 *  - "co-operate" -> "Co-Operate"
 *
 * @param {string} input
 * @returns {string}
 */
function formatTextToTitleCase(input) {
	if (input === null || input === undefined) return '';
	// Convert to string and lowercase first to normalize
	const s = String(input).toLowerCase();
	// Capitalize first letter of each word. Word boundary \b works well for most cases,
	// including words after punctuation like apostrophes and hyphens.
	return s.replace(/\b([a-z])/g, (match, p1) => p1.toUpperCase());
}

function isValidPositiveNumber(input) {
	/**
	 * Return true if input represents a positive finite number (> 0).
	 * Accepts numbers and numeric strings (with optional surrounding whitespace).
	 * Rejects null/undefined, empty/whitespace-only strings, NaN, Infinity, and non-numeric strings.
	 */
	if (input === null || input === undefined) return false;
	if (typeof input === 'string' && input.trim().length === 0) return false;
	const n = Number(input);
	return Number.isFinite(n) && n > 0;
}

module.exports = { formatTextToTitleCase, isValidPositiveNumber };

// Quick self-demo when run directly
if (require.main === module) {
	const examples = [
		"hello WORLD",
		"this is a TEST's example: o'reilly and co-operate",
		"  multiple   spaces\nnewlines\tand tabs  "
	];
	for (const ex of examples) {
		console.log('IN :', ex);
		console.log('OUT:', formatTextToTitleCase(ex));
		console.log('---');
	}
}

/**
 * Return a new array containing only even numbers from the provided array.
 * - Accepts numbers or numeric strings (coerced to Number).
 * - Filters out NaN, Infinity, and non-finite values.
 * - Preserves 0 as even.
 * @param {Array} arr
 * @returns {Array<number>}
 */
function filterEvenNumbers(arr) {
	if (!Array.isArray(arr)) return [];
	return arr.reduce((out, v) => {
		const n = Number(v);
		if (!Number.isFinite(n)) return out;
		// Use Math.abs to handle negative even numbers correctly; modulo works with negatives too
		if (n % 2 === 0) out.push(n);
		return out;
	}, []);
}

// Add to exports (keep existing exports intact)
/**
 * Format a Date object into 'MMDDYYYY'. Returns empty string for invalid input.
 * @param {Date} date
 * @returns {string}
 */
function formatDateToMMDDYYYY(date) {
	if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
	const mm = String(date.getMonth() + 1).padStart(2, '0');
	const dd = String(date.getDate()).padStart(2, '0');
	const yyyy = String(date.getFullYear());
	return mm + dd + yyyy;
}

// Add to exports (keep existing exports intact)
module.exports = Object.assign({}, module.exports, { filterEvenNumbers, formatDateToMMDDYYYY });


