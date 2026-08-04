import { test } from "node:test";
import assert from "node:assert/strict";
import { reverseList, reverseListRecursive, fromArray, toArray } from "./solution.ts";

test("iterative - example from the statement", () => {
    assert.deepEqual(toArray(reverseList(fromArray([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
});

test("recursive - same result", () => {
    assert.deepEqual(toArray(reverseListRecursive(fromArray([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
});

test("two nodes", () => {
    assert.deepEqual(toArray(reverseList(fromArray([1, 2]))), [2, 1]);
});

test("single node", () => {
    assert.deepEqual(toArray(reverseList(fromArray([1]))), [1]);
});

test("empty list", () => {
    assert.equal(reverseList(null), null);
    assert.equal(reverseListRecursive(null), null);
});
