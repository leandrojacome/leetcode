import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidBST, isValidBSTInorder, buildTree } from "./solution.ts";

test("valid BST", () => {
    const tree = buildTree([2, 1, 3]);
    assert.equal(isValidBST(tree), true);
    assert.equal(isValidBSTInorder(tree), true);
});

test("the classic trap: a grandchild violates the grandparent", () => {
    //     5
    //    / \
    //   1   7
    //      / \
    //     4   8     4 sits in the RIGHT subtree of 5, yet 4 < 5
    const tree = buildTree([5, 1, 7, null, null, 4, 8]);
    assert.equal(isValidBST(tree), false);
    assert.equal(isValidBSTInorder(tree), false);
});

test("invalid example from the statement", () => {
    assert.equal(isValidBST(buildTree([5, 1, 4, null, null, 3, 6])), false);
});

test("duplicates are invalid", () => {
    assert.equal(isValidBST(buildTree([2, 2, 2])), false);
    assert.equal(isValidBSTInorder(buildTree([2, 2, 2])), false);
});

test("empty tree and single node are valid", () => {
    assert.equal(isValidBST(null), true);
    assert.equal(isValidBST(buildTree([1])), true);
});

test("larger BST", () => {
    assert.equal(isValidBST(buildTree([8, 4, 12, 2, 6, 10, 14])), true);
});
