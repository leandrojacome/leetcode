import { test } from "node:test";
import assert from "node:assert/strict";
import { sortColors } from "./solution.ts";

function apply(input: number[]): number[] {
    const copy = [...input];
    sortColors(copy);
    return copy;
}

test("examples from the statement", () => {
    assert.deepEqual(apply([2, 0, 2, 1, 1, 0]), [0, 0, 1, 1, 2, 2]);
    assert.deepEqual(apply([2, 0, 1]), [0, 1, 2]);
});

test("already sorted", () => {
    assert.deepEqual(apply([0, 1, 2]), [0, 1, 2]);
});

test("reverse order", () => {
    assert.deepEqual(apply([2, 2, 1, 1, 0, 0]), [0, 0, 1, 1, 2, 2]);
});

test("single colour", () => {
    assert.deepEqual(apply([1, 1, 1]), [1, 1, 1]);
    assert.deepEqual(apply([2, 2]), [2, 2]);
});

test("degenerate inputs", () => {
    assert.deepEqual(apply([0]), [0]);
    assert.deepEqual(apply([]), []);
});
