import { test } from "node:test";
import assert from "node:assert/strict";
import { moveZeroes } from "./solution.ts";

function apply(input: number[]): number[] {
    const copy = [...input];
    moveZeroes(copy);
    return copy;
}

test("example from the statement", () => {
    assert.deepEqual(apply([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0]);
});

test("keeps the relative order of non-zeros", () => {
    assert.deepEqual(apply([4, 0, 5, 0, 6]), [4, 5, 6, 0, 0]);
});

test("all zeros", () => {
    assert.deepEqual(apply([0, 0, 0]), [0, 0, 0]);
});

test("no zeros", () => {
    assert.deepEqual(apply([1, 2, 3]), [1, 2, 3]);
});

test("single element", () => {
    assert.deepEqual(apply([0]), [0]);
});
