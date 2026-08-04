import { test } from "node:test";
import assert from "node:assert/strict";
import { maxSubArray } from "./solution.ts";

test("example from the statement", () => {
    assert.equal(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
});

test("all negative returns the largest element", () => {
    assert.equal(maxSubArray([-3, -1, -2]), -1);
});

test("single element", () => {
    assert.equal(maxSubArray([1]), 1);
    assert.equal(maxSubArray([-1]), -1);
});

test("all positive returns the whole array", () => {
    assert.equal(maxSubArray([5, 4, -1, 7, 8]), 23);
});
