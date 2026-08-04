import { test } from "node:test";
import assert from "node:assert/strict";
import { topKFrequent } from "./solution.ts";

// Ties may come back in any order, so compare sorted.
const sorted = (arr: number[]) => [...arr].sort((a, b) => a - b);

test("examples from the statement", () => {
    assert.deepEqual(sorted(topKFrequent([1, 1, 1, 2, 2, 3], 2)), [1, 2]);
    assert.deepEqual(topKFrequent([1], 1), [1]);
});

test("k equals the number of distinct values", () => {
    assert.deepEqual(sorted(topKFrequent([1, 2, 3], 3)), [1, 2, 3]);
});

test("every value has the same frequency", () => {
    assert.equal(topKFrequent([1, 2, 3, 4], 2).length, 2);
});

test("negative numbers", () => {
    assert.deepEqual(sorted(topKFrequent([-1, -1, -2, -2, -2, 3], 2)), [-2, -1]);
});
