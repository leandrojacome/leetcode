import { test } from "node:test";
import assert from "node:assert/strict";
import { lowestCommonAncestor, lowestCommonAncestorBST, buildTree, findNode } from "./solution.ts";

//         3
//        / \
//       5   1
//      / \ / \
//     6  2 0  8
//       / \
//      7   4
const tree = buildTree([3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]);

const lca = (a: number, b: number) =>
    lowestCommonAncestor(tree, findNode(tree, a)!, findNode(tree, b)!)?.val;

test("examples from the statement", () => {
    assert.equal(lca(5, 1), 3);
    assert.equal(lca(5, 4), 5); // a node can be the ancestor of the other
});

test("nodes deep in different subtrees", () => {
    assert.equal(lca(7, 4), 2);
    assert.equal(lca(6, 4), 5);
    assert.equal(lca(7, 8), 3);
});

test("the same node twice", () => {
    assert.equal(lca(6, 6), 6);
});

test("BST version", () => {
    const bst = buildTree([6, 2, 8, 0, 4, 7, 9]);
    const node = (v: number) => findNode(bst, v)!;

    assert.equal(lowestCommonAncestorBST(bst, node(2), node(8))?.val, 6);
    assert.equal(lowestCommonAncestorBST(bst, node(2), node(4))?.val, 2);
    assert.equal(lowestCommonAncestorBST(bst, node(0), node(4))?.val, 2);
    assert.equal(lowestCommonAncestorBST(bst, node(7), node(9))?.val, 8);
});
