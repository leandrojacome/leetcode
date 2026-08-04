import { test } from "node:test";
import assert from "node:assert/strict";
import { merge } from "./solution.ts";

test("examples from the statement", () => {
    assert.deepEqual(merge([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
    assert.deepEqual(merge([[1, 4], [4, 5]]), [[1, 5]]);
});

test("interval fully contained in another", () => {
    assert.deepEqual(merge([[1, 10], [2, 3]]), [[1, 10]]);
});

test("unsorted input", () => {
    assert.deepEqual(merge([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]]);
});

test("no overlap", () => {
    assert.deepEqual(merge([[1, 2], [3, 4]]), [[1, 2], [3, 4]]);
});

test("degenerate inputs", () => {
    assert.deepEqual(merge([]), []);
    assert.deepEqual(merge([[1, 4]]), [[1, 4]]);
});

test("does not mutate the input", () => {
    const input = [[1, 3], [2, 6]];
    merge(input);
    assert.deepEqual(input, [[1, 3], [2, 6]]);
});
