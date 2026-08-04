import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDepth, minDepth, buildTree } from "./solution.ts";

test("examples from the statement", () => {
    assert.equal(maxDepth(buildTree([3, 9, 20, null, null, 15, 7])), 3);
    assert.equal(maxDepth(buildTree([1, null, 2])), 2);
});

test("empty tree and single node", () => {
    assert.equal(maxDepth(null), 0);
    assert.equal(maxDepth(buildTree([1])), 1);
});

test("degenerate tree", () => {
    assert.equal(maxDepth(buildTree([1, 2, null, 3, null, 4])), 4);
});

test("minDepth is not just Math.min", () => {
    assert.equal(minDepth(buildTree([2, null, 3, null, 4])), 3);
    assert.equal(minDepth(buildTree([3, 9, 20, null, null, 15, 7])), 2);
});
