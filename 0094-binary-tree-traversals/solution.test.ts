import { test } from "node:test";
import assert from "node:assert/strict";
import { preorder, inorder, postorder, levelOrder, buildTree } from "./solution.ts";

//        3
//       / \
//      9  20
//        /  \
//       15   7
const tree = buildTree([3, 9, 20, null, null, 15, 7]);

test("preorder", () => {
    assert.deepEqual(preorder(tree), [3, 9, 20, 15, 7]);
});

test("inorder", () => {
    assert.deepEqual(inorder(tree), [9, 3, 15, 20, 7]);
});

test("postorder", () => {
    assert.deepEqual(postorder(tree), [9, 15, 7, 20, 3]);
});

test("level order", () => {
    assert.deepEqual(levelOrder(tree), [[3], [9, 20], [15, 7]]);
});

test("inorder of a BST is sorted", () => {
    assert.deepEqual(inorder(buildTree([5, 3, 8, 1, 4, 7, 9])), [1, 3, 4, 5, 7, 8, 9]);
});

test("empty tree", () => {
    assert.deepEqual(inorder(null), []);
    assert.deepEqual(levelOrder(null), []);
});

test("root only", () => {
    assert.deepEqual(preorder(buildTree([1])), [1]);
    assert.deepEqual(levelOrder(buildTree([1])), [[1]]);
});
