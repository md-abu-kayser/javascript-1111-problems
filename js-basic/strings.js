/**
 * Topic: String Manipulation, Searching & Formatting
 * Directory: js-basic/strings.js
 */

/**
 * Validates whether a string is a palindrome, ignoring case and non-alphanumeric characters.
 *
 * Time Complexity: O(n) — single pass with two pointers
 * Space Complexity: O(1) — constant extra memory without allocating reversed strings
 *
 * @param {string} input
 * @returns {boolean}
 */
function isAlphanumericPalindrome(input) {
  if (typeof input !== "string") {
    throw new TypeError("Expected a string input.");
  }

  let left = 0;
  let right = input.length - 1;

  const isAlphaNumeric = (char) => /[a-z0-9]/i.test(char);

  while (left < right) {
    while (left < right && !isAlphaNumeric(input[left])) {
      left++;
    }
    while (left < right && !isAlphaNumeric(input[right])) {
      right--;
    }

    if (input[left].toLowerCase() !== input[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

/**
 * Finds the first non-repeating character in a string.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(k) where k is the character set size
 *
 * @param {string} text
 * @returns {string | null}
 */
function firstUniqueCharacter(text) {
  if (typeof text !== "string") {
    throw new TypeError("Expected a string input.");
  }

  if (text.length === 0) {
    return null;
  }

  const frequency = new Map();

  for (const char of text) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  for (const [char, count] of frequency.entries()) {
    if (count === 1) {
      return char;
    }
  }

  return null;
}

// --- Execution & Verification ---
console.log(isAlphanumericPalindrome("A man, a plan, a canal: Panama")); // true
console.log(isAlphanumericPalindrome("")); // true
console.log(firstUniqueCharacter("javascript")); // "j"
console.log(firstUniqueCharacter("aabb")); // null

module.exports = {
  isAlphanumericPalindrome,
  firstUniqueCharacter,
};