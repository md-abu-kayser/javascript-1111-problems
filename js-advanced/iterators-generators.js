/**
 * Topic: Iteration Protocols, Custom Iterators & Lazy Generators
 * Directory: js-advanced/iterators-generators.js
 */

/**
 * Creates a custom iterable numeric range adhering to the ECMAScript Iteration Protocol.
 *
 * Time Complexity: O((end - start) / step)
 * Space Complexity: O(1) — generates values on demand instead of allocating an array
 *
 * @param {number} start
 * @param {number} end
 * @param {number} [step=1]
 * @returns {Iterable<number>}
 */
function createLazyRange(start, end, step = 1) {
  if (typeof start !== "number" || typeof end !== "number" || typeof step !== "number") {
    throw new TypeError("Range bounds and step must be valid numbers.");
  }

  if (step <= 0) {
    throw new RangeError("Step must be a positive number greater than 0.");
  }

  return {
    [Symbol.iterator]() {
      let current = start;

      return {
        next() {
          if (current <= end) {
            const value = current;
            current += step;
            return { value, done: false };
          }
          return { value: undefined, done: true };
        },
      };
    },
  };
}

/**
 * Lazily yields fixed-size chunks from an iterable or array without materializing all chunks upfront.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(chunkSize) per yielded batch
 *
 * @template T
 * @param {Iterable<T>} iterable
 * @param {number} chunkSize
 * @yields {T[]}
 */
function* chunkStream(iterable, chunkSize) {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError("Chunk size must be a positive integer.");
  }

  let batch = [];

  for (const item of iterable) {
    batch.push(item);
    if (batch.length === chunkSize) {
      yield batch;
      batch = [];
    }
  }

  if (batch.length > 0) {
    yield batch;
  }
}

// --- Execution & Verification ---
const evenNumbers = createLazyRange(2, 10, 2);
console.log([...evenNumbers]); // [2, 4, 6, 8, 10]

const largeDataset = createLazyRange(1, 7, 1);
const batches = [...chunkStream(largeDataset, 3)];
console.log(batches); // [[1, 2, 3], [4, 5, 6], [7]]

module.exports = {
  createLazyRange,
  chunkStream,
};