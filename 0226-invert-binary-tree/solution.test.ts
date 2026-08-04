import { test } from "node:test";
import assert from "node:assert/strict";
import { invertTree, isSymmetric, buildTree, toLevelArray } from "./solution.ts";

test("example from the statement", () => {
    assert.deepEqual(toLevelArray(invertTree(buildTree([4, 2, 7, 1, 3, 6, 9]))), [4, 7, 2, 9, 6, 3, 1]);
});

test("two levels", () => {
    assert.deepEqual(toLevelArray(invertTree(buildTree([2, 1, 3]))), [2, 3, 1]);
});

test("empty tree and single node", () => {
    assert.equal(invertTree(null), null);
    assert.deepEqual(toLevelArray(invertTree(buildTree([1]))), [1]);
});

test("inverting twice restores the original", () => {
    const original = toLevelArray(buildTree([4, 2, 7, 1, 3, 6, 9]));
    const tree = buildTree([4, 2, 7, 1, 3, 6, 9]);
    assert.deepEqual(toLevelArray(invertTree(invertTree(tree))), original);
});

test("isSymmetric", () => {
    assert.equal(isSymmetric(buildTree([1, 2, 2, 3, 4, 4, 3])), true);
    assert.equal(isSymmetric(buildTree([1, 2, 2, null, 3, null, 3])), false);
    assert.equal(isSymmetric(null), true);
});
