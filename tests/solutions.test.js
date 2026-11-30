const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const {
  isAlphanumericPalindrome,
  firstUniqueCharacter,
} = require("../js-basic/strings.js");

const {
  createLazyRange,
  chunkStream,
} = require("../js-advanced/iterators-generators.js");

describe("js-basic: strings.js", () => {
  it("validates palindromes with mixed casing and punctuation", () => {
    assert.equal(isAlphanumericPalindrome("RaceCar"), true);
    assert.equal(isAlphanumericPalindrome("No 'x' in Nixon"), true);
    assert.equal(isAlphanumericPalindrome("JavaScript"), false);
  });

  it("handles empty strings and throws TypeError on invalid input", () => {
    assert.equal(isAlphanumericPalindrome(""), true);
    assert.throws(() => isAlphanumericPalindrome(null), TypeError);
    assert.throws(() => firstUniqueCharacter(12345), TypeError);
  });

  it("returns first non-repeating character or null", () => {
    assert.equal(firstUniqueCharacter("swiss"), "w");
    assert.equal(firstUniqueCharacter("aabbcc"), null);
    assert.equal(firstUniqueCharacter(""), null);
  });
});

describe("js-advanced: iterators-generators.js", () => {
  it("iterates lazily over valid numeric bounds", () => {
    assert.deepEqual([...createLazyRange(1, 5, 2)], [1, 3, 5]);
  });

  it("throws RangeError when step is zero or negative", () => {
    assert.throws(() => createLazyRange(1, 5, 0), RangeError);
    assert.throws(() => createLazyRange(1, 5, -1), RangeError);
  });

  it("chunks iterables incrementally and handles remainder batches", () => {
    const result = [...chunkStream([10, 20, 30, 40, 50], 2)];
    assert.deepEqual(result, [[10, 20], [30, 40], [50]]);
    assert.deepEqual([...chunkStream([], 3)], []);
  });
});